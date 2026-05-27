import { Routes } from "@angular/router";

import { AuthChildGuard, AuthGuard } from "src/app/core/auth/auth.guard";
import { HomePage } from "src/app/core/layout/HomePage/home/home.page";
import { LoginPage } from "src/app/core/layout/LoginPage/login.page";

export const routes: Routes = [
	{
		path: "login",
		component: LoginPage,
	},
	{
		path: "",
		component: HomePage,
		canActivate: [AuthGuard],
	},
	{
		path: "",
		canActivateChild: [AuthChildGuard],
		loadChildren: () => import("src/app/pages/pages.routes").then((m) => m.PagesRoutes),
	},
	{ path: "**", redirectTo: "" },
	{
		path: "confirm",
		loadComponent: () => import("./components/confirm/confirm.page").then((m) => m.ConfirmPage),
	},
];
