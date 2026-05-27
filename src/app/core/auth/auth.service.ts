import { HttpClient } from "@angular/common/http";
import { inject, Injectable, signal } from "@angular/core";
import { Router } from "@angular/router";
import { NavController } from "@ionic/angular";
import { ToastrService } from "ngx-toastr";
import { Observable, tap } from "rxjs";

import { API_URL } from "src/app/app.page";
import { AuthDTO } from "src/app/interfaces/common/AuthDTO";
import { AuthUser } from "src/app/interfaces/common/AuthUser";

@Injectable({ providedIn: "root" })
export class AuthService {
	private readonly http = inject(HttpClient);
	private readonly router = inject(Router);
	private readonly navCtrl = inject(NavController);
	private readonly toastr = inject(ToastrService);
	private readonly apiUrl = inject(API_URL);

	// 🔐 Signals with localStorage / sessionStorage persistence
	private readonly _token = signal<string | null>(sessionStorage.getItem("authToken"));
	private readonly _user = signal<AuthUser | null>(JSON.parse(sessionStorage.getItem("authUser") || "null"));
	private readonly _access = signal<string[]>(JSON.parse(sessionStorage.getItem("authAccess") || "[]"));

	readonly token = this._token.asReadonly();
	readonly user = this._user.asReadonly();
	readonly access = this._access.asReadonly();
	// readonly isAuthenticated = computed(() => !!this._token());

	// ✅ LOGIN
	login(payload: { username: string; password: string }): Observable<AuthDTO> {
		return this.http.post<AuthDTO>(`${this.apiUrl}/sign_in`, payload).pipe(
			tap((res) => {
				// Save in signals
				this._token.set(res.token);
				this._user.set(res.user);
				this._access.set(res.access);

				// Persist to storage
				sessionStorage.setItem("authToken", res.token);
				sessionStorage.setItem("authUser", JSON.stringify(res.user));
				sessionStorage.setItem("authAccess", JSON.stringify(res.access));
				this.router.navigateByUrl("/", { replaceUrl: true });
			}),
		);
	}

	// ✅ LOGOUT
	logout(): void {
		this._token.set(null);
		this._user.set(null);
		this._access.set([]);

		sessionStorage.removeItem("authToken");
		sessionStorage.removeItem("authUser");
		sessionStorage.removeItem("authAccess");

		this.router.navigateByUrl("/login");
		this.toastr.info("You have been logged out");
	}

	// ✅ GETTERS
	getToken(): string | null {
		return this._token();
	}

	getUser(): AuthUser | null {
		return this._user();
	}

	getAccess(): string[] {
		return this._access();
	}

	get isAuthenticated(): boolean {
		return !!this._token();
	}
	// ✅ Restore state after reload
	restoreSession(): boolean {
		const token = sessionStorage.getItem("authToken");
		const user = sessionStorage.getItem("authUser");
		const access = sessionStorage.getItem("authAccess");

		if (token && user) {
			this._token.set(token);
			this._user.set(JSON.parse(user));
			this._access.set(JSON.parse(access || "[]"));
			return true;
		}
		return false;
	}
}
