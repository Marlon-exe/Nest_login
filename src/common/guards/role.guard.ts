import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) { }

  canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
    const requiredRoles = this.reflector.get<string[]>('role', context.getHandler());
    if (!requiredRoles) return true

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    const hasRole = user.roles((role: string) => requiredRoles.includes(role));
    if (!hasRole) throw new ForbiddenException('You do not have permission');

    return true;
  }
}
