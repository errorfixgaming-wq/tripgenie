const db = require("./db");

function createUser(username, email, hashedPassword, callback) {
  db.run(
    "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
    [username, email, hashedPassword],
    function (err) {
      callback(err, this.lastID);
    }
  );
}

function findUserByUsername(username, callback) {
  db.get("SELECT * FROM users WHERE username = ?", [username], callback);
}

module.exports = { createUser, findUserByUsername };
