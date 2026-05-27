import { BaseDTO } from "src/app/interfaces/common/BaseDTO";

export interface MaterialDTO extends BaseDTO {
	id: number;
	name: string;
	description: string;
}
