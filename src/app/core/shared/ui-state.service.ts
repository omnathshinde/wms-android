import { inject, Injectable, signal } from "@angular/core";
import { NavigationCancel, NavigationEnd, NavigationError, NavigationStart, Router } from "@angular/router";

@Injectable({ providedIn: "root" })
export class UiStateService {
	private readonly router = inject(Router);

	readonly loading = signal<boolean>(false);
	private timeout: ReturnType<typeof setTimeout> | null = null;

	constructor() {
		this.router.events.subscribe((event) => {
			if (event instanceof NavigationStart) {
				this.startDelayed();
			} else if (
				event instanceof NavigationEnd ||
				event instanceof NavigationCancel ||
				event instanceof NavigationError
			) {
				setTimeout(() => this.stop(), 100);
			}
		});
	}

	start(): void {
		if (this.timeout) clearTimeout(this.timeout);
		this.loading.set(true);
	}

	startDelayed(delay = 150): void {
		if (this.timeout) clearTimeout(this.timeout);
		this.timeout = setTimeout(() => this.loading.set(true), delay);
	}

	stop(): void {
		if (this.timeout) clearTimeout(this.timeout);
		this.timeout = null;
		this.loading.set(false);
	}
}
