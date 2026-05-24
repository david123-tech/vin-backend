import { Request, Response, NextFunction } from 'express';
export declare function deviceAuth(req: Request, _res: Response, next: NextFunction): void;
declare global {
    namespace Express {
        interface Request {
            deviceId?: string;
        }
    }
}
//# sourceMappingURL=deviceAuth.d.ts.map