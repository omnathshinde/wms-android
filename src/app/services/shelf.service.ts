import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";

import { API_URL } from "src/app/app.page";
import { ApiResponse } from "src/app/interfaces/common/ApiResponse";
import { ShelfDTO } from "src/app/interfaces/models/ShelfDTO";

@Injectable({ providedIn: "root" })
export class ShelfService {
	private readonly apiUrl = inject(API_URL);
	private readonly http = inject(HttpClient);

	getAll<T>(query: string): Observable<ApiResponse<T>> {
		return this.http.get<ApiResponse<T>>(`${this.apiUrl}/shelf?${query}`);
	}
	search(query: string): Observable<ApiResponse<ShelfDTO[]>> {
		return this.http.get<ApiResponse<ShelfDTO[]>>(`${this.apiUrl}/shelf/search/records?${query}`);
	}
}
