// Very small in-memory token store. Real app would persist this per user.
const _store = new Map();

function _key(userId, broker) { return `${userId}:${broker}`; }

function getToken(userId, broker) {
  return _store.get(_key(userId, broker)) || null;
}

function saveToken(userId, broker, tokenObj) {
  _store.set(_key(userId, broker), tokenObj);
}

module.exports = { getToken, saveToken };
