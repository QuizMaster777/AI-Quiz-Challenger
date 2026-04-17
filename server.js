const http = require("http");
const fs = require("fs");
const path = require("path");
const { URL } = require("url");

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || "0.0.0.0";
const ROOT_DIR = __dirname;
const LEADERBOARD_FILE = path.join(ROOT_DIR, "leaderboard.json");

const MIME_TYPES = {
    ".css": "text/css; charset=utf-8",
    ".html": "text/html; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".mp3": "audio/mpeg",
    ".png": "image/png"
};

function ensureLeaderboardFile() {
    if (!fs.existsSync(LEADERBOARD_FILE)) {
        fs.writeFileSync(LEADERBOARD_FILE, "[]", "utf8");
    }
}

function readLeaderboard() {
    ensureLeaderboardFile();

    try {
        const parsed = JSON.parse(fs.readFileSync(LEADERBOARD_FILE, "utf8"));
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        fs.writeFileSync(LEADERBOARD_FILE, "[]", "utf8");
        return [];
    }
}

function writeLeaderboard(entries) {
    fs.writeFileSync(LEADERBOARD_FILE, JSON.stringify(entries, null, 2), "utf8");
}

function normalizeEntry(entry) {
    const name = typeof entry.name === "string" ? entry.name.trim() : "";
    const score = Number(entry.score);

    if (!name || Number.isNaN(score) || !Number.isFinite(score)) {
        return null;
    }

    return {
        name: name.slice(0, 40),
        score: Math.max(0, Math.floor(score))
    };
}

function getLeaderboardEntries(entries) {
    const bestScoresByName = new Map();

    entries.filter(Boolean).forEach(entry => {
        const existing = bestScoresByName.get(entry.name);
        if (!existing || entry.score > existing.score) {
            bestScoresByName.set(entry.name, entry);
        }
    });

    return Array.from(bestScoresByName.values())
        .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
}

function sendJson(response, statusCode, payload) {
    response.writeHead(statusCode, {
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
        "Access-Control-Allow-Origin": "*",
        "Content-Type": "application/json; charset=utf-8"
    });
    response.end(JSON.stringify(payload));
}

function serveFile(requestPath, response) {
    const relativePath = requestPath === "/" ? "index.html" : requestPath.replace(/^\/+/, "");
    const filePath = path.resolve(ROOT_DIR, relativePath);

    if (!filePath.startsWith(ROOT_DIR)) {
        sendJson(response, 403, { error: "Forbidden" });
        return;
    }

    fs.readFile(filePath, (error, content) => {
        if (error) {
            if (error.code === "ENOENT") {
                sendJson(response, 404, { error: "Not found" });
                return;
            }

            sendJson(response, 500, { error: "Failed to read file" });
            return;
        }

        const ext = path.extname(filePath).toLowerCase();
        response.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
        response.end(content);
    });
}

const server = http.createServer((request, response) => {
    const url = new URL(request.url, `http://${request.headers.host}`);

    if (url.pathname === "/api/leaderboard") {
        if (request.method === "OPTIONS") {
            response.writeHead(204, {
                "Access-Control-Allow-Headers": "Content-Type",
                "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
                "Access-Control-Allow-Origin": "*"
            });
            response.end();
            return;
        }

        if (request.method === "GET") {
            sendJson(response, 200, { leaderboard: getLeaderboardEntries(readLeaderboard()) });
            return;
        }

        if (request.method === "POST") {
            let body = "";

            request.on("data", chunk => {
                body += chunk;
                if (body.length > 10_000) {
                    request.destroy();
                }
            });

            request.on("end", () => {
                try {
                    const entry = normalizeEntry(JSON.parse(body || "{}"));

                    if (!entry) {
                        sendJson(response, 400, { error: "Invalid leaderboard entry" });
                        return;
                    }

                    const leaderboard = getLeaderboardEntries([...readLeaderboard(), entry]);
                    writeLeaderboard(leaderboard);
                    sendJson(response, 201, { leaderboard });
                } catch (error) {
                    sendJson(response, 400, { error: "Invalid JSON payload" });
                }
            });
            return;
        }

        sendJson(response, 405, { error: "Method not allowed" });
        return;
    }

    serveFile(url.pathname, response);
});

ensureLeaderboardFile();

server.listen(PORT, HOST, () => {
    console.log(`AI Quiz Challenge server running on http://${HOST}:${PORT}`);
});
