import { Request, Response, NextFunction } from 'express';

export function deviceAuth(req: Request, _res: Response, next: NextFunction): void {
  const deviceId = req.headers['x-device-id'] as string;
  if (!deviceId || typeof deviceId !== 'string' || deviceId.length < 10) {
    _res.status(401).json({ error: 'x-device-id header is required' });
    return;
  }
  req.deviceId = deviceId;
  next();
}

declare global {
  namespace Express {
    interface Request {
      deviceId?: string;
    }
  }
}
