import { inject } from "@angular/core";
import { CanActivateChildFn, CanActivateFn, Router } from "@angular/router";

import { AuthService } from "src/app/core/auth/auth.service";

/** 🔐 Guard for normal routes */
export const AuthGuard: CanActivateFn = () => {
	const auth = inject(AuthService);
	const router = inject(Router);
	auth.restoreSession();

	if (auth.isAuthenticated) return true;
	return router.createUrlTree(["/login"]);
};

/** 🔐 Guard for child routes (nested pages) */
export const AuthChildGuard: CanActivateChildFn = () => {
	const auth = inject(AuthService);
	const router = inject(Router);
	auth.restoreSession();

	if (auth.isAuthenticated) return true;
	return router.createUrlTree(["/login"]);
};
