import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";

import { API_URL } from "src/app/app.page";
import { ApiResponse } from "src/app/interfaces/common/ApiResponse";
import { InwardDTO } from "src/app/interfaces/models/InwardDTO";

@Injectable({ providedIn: "root" })
export class InwardService {
	private readonly apiUrl = inject(API_URL);
	private readonly http = inject(HttpClient);

	// getAll(query: string): Observable<ApiResponse<InwardDTO[]>> {
	//     return this.http.get<ApiResponse<InwardDTO[]>>(`${this.apiUrl}/inward?${query}`);
	// }

	getAll<T>(query: string): Observable<ApiResponse<T>> {
		return this.http.get<ApiResponse<T>>(`${this.apiUrl}/inward?${query}`);
	}

	search(query: string): Observable<ApiResponse<InwardDTO[]>> {
		return this.http.get<ApiResponse<InwardDTO[]>>(`${this.apiUrl}/inward/search/records${query}`);
	}
}
