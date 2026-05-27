import { AuthUser } from "src/app/interfaces/common/AuthUser";

export interface AuthDTO {
	token: string;
	user: AuthUser;
	access: string[];
}
