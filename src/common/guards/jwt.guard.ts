import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Observable } from "rxjs";


@Injectable()
export class JwtGuard implements CanActivate{
    constructor(private jwtService: JwtService){}

    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest();
        const authHeader = request.headers['authorization'];

        if(!authHeader) throw new UnauthorizedException('Token not found');

        const token = authHeader.split(' ')[1];
        if(!token) throw new UnauthorizedException('Token not found');

        try {
            const paylod = this.jwtService.verify(token,{
                secret: process.env.JWT_SECRET,
            });

            request.user = paylod;
            return true;
        } catch (error) {
            throw new UnauthorizedException('Invalid tokend')
        }          
    }
}
