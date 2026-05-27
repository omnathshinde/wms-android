import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";

import { API_URL } from "src/app/app.page";
import { ApiResponse } from "src/app/interfaces/common/ApiResponse";
import { AuditDTO } from "src/app/interfaces/models/AuditDTO";

@Injectable({ providedIn: "root" })
export class AuditService {
	private readonly apiUrl = inject(API_URL);
	private readonly http = inject(HttpClient);

	getAll<T>(query: string): Observable<ApiResponse<T>> {
		return this.http.get<ApiResponse<T>>(`${this.apiUrl}/audit?${query}`);
	}

	search(query: string): Observable<ApiResponse<AuditDTO[]>> {
		return this.http.get<ApiResponse<AuditDTO[]>>(`${this.apiUrl}/audit/search/records${query}`);
	}
}
