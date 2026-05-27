import { Component, ElementRef, inject, OnInit, signal, ViewChild } from "@angular/core";
import { FormBuilder, Validators } from "@angular/forms";
import { Router } from "@angular/router";
import { NavController } from "@ionic/angular";
import { ToastrService } from "ngx-toastr";

import { AppModule } from "src/app/configs/app.module";
import { AuthService } from "src/app/core/auth/auth.service";
import { SpeechService } from "src/app/core/shared/speech.service";

interface LoginPayload {
	username: string;
	password: string;
}

@Component({
	selector: "app-login",
	templateUrl: "./login.page.html",
	styleUrls: ["./login.page.scss"],
	standalone: true,
	imports: [...AppModule],
})
export class LoginPage implements OnInit {
	logoImage = "assets/provider_logo_large.png";
	clientImage = "assets/client-logo.png";
	hidePassword = signal(true);

	private fb = inject(FormBuilder);
	private toastr = inject(ToastrService);
	private auth = inject(AuthService);
	private navCtrl = inject(NavController);
	private router = inject(Router);
	private speech = inject(SpeechService);

	@ViewChild("usernameInput") usernameInputRef!: ElementRef;

	loginForm = this.fb.nonNullable.group({
		username: ["", [Validators.required]],
		password: ["", [Validators.required]],
	});

	ngOnInit() {
		setTimeout(() => {
			this.usernameInputRef?.nativeElement.focus();
		}, 50);
		if (this.auth.isAuthenticated) {
			this.navCtrl.navigateForward("");
		}
	}

	get username() {
		return this.loginForm.controls.username;
	}

	get password() {
		return this.loginForm.controls.password;
	}

	togglePasswordVisibility() {
		this.hidePassword.update((v) => !v);
	}

	onSubmit() {
		if (this.loginForm.invalid) {
			this.toastr.warning("Please fill in all fields correctly");
			return;
		}
		const payload: LoginPayload = this.loginForm.getRawValue();
		this.auth.login(payload).subscribe({
			next: (res) => {
				this.toastr.success(`Welcome ${res.user.username}`);
			},
		});
		this.onReset();
	}

	onReset() {
		this.loginForm.reset();
		this.loginForm.markAsPristine();
		this.loginForm.markAsUntouched();
		this.username.setErrors(null);
		this.password.setErrors(null);
		this.usernameInputRef.nativeElement.focus();
	}

	onForgotPassword(): void {
		const msg = "Please contact Administrator to reset your password";
		this.toastr.info(msg);
		this.speech.speak(msg);
	}
}
