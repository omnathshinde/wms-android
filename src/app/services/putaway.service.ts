import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";

import { API_URL } from "src/app/app.page";
import { ApiResponse } from "src/app/interfaces/common/ApiResponse";
import { InwardDTO } from "src/app/interfaces/models/InwardDTO";

export interface BulkUploadPayload {
	barcodes: string[];
	shelfId: string | number | null;
	shelfName: string;
}
@Injectable({ providedIn: "root" })
export class PutawayService {
	private readonly apiUrl = inject(API_URL);
	private readonly http = inject(HttpClient);

	getAll<T>(query: string): Observable<ApiResponse<T>> {
		return this.http.get<ApiResponse<T>>(`${this.apiUrl}/putaway?${query}`);
	}

	search(query: string): Observable<ApiResponse<InwardDTO[]>> {
		return this.http.get<ApiResponse<InwardDTO[]>>(`${this.apiUrl}/putaway/search/records${query}`);
	}

	bulkUpload(payload: BulkUploadPayload): Observable<ApiResponse<InwardDTO[]>> {
		return this.http.post<ApiResponse<InwardDTO[]>>(`${this.apiUrl}/putaway/bulk-records`, payload);
	}
}
