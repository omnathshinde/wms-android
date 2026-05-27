export interface AuthUser {
	id: string;
	username: string;
	employeeId?: string;
	email?: string;
	role?: string;
	site?: string;
	roleId: string;
	siteId: string | null;
	token: string;
}
