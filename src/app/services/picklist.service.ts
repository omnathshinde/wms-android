import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";

import { API_URL } from "src/app/app.page";

@Injectable({ providedIn: "root" })
export class PicklistService {
	private readonly apiUrl = inject(API_URL);
	private readonly http = inject(HttpClient);

	getAll(query: string): Observable<any> {
		return this.http.get<any>(`${this.apiUrl}/picklist?${query}`);
	}
	search(query: string): Observable<any> {
		return this.http.get<any>(`${this.apiUrl}/picklist/search/records?${query}`);
	}
	update(id: any, data: any): Observable<any> {
		return this.http.put<any>(`${this.apiUrl}/picklist/${id}`, data).pipe((response) => {
			return response;
		});
	}
}
