import { BaseDTO } from "src/app/interfaces/common/BaseDTO";
import { RackDTO } from "src/app/interfaces/models/RackDTO";

export interface ShelfDTO extends BaseDTO {
	id: number;
	name: string;
	description: string;
	barcode: string;
	capacity: number;
	loadedCapacity: number;
	volume: number;
	loadedVolume: number;
	rackId: number;
	rack: RackDTO;
}
