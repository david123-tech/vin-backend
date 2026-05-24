"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deviceAuth = deviceAuth;
function deviceAuth(req, _res, next) {
    const deviceId = req.headers['x-device-id'];
    if (!deviceId || typeof deviceId !== 'string' || deviceId.length < 10) {
        _res.status(401).json({ error: 'x-device-id header is required' });
        return;
    }
    req.deviceId = deviceId;
    next();
}
//# sourceMappingURL=deviceAuth.js.map