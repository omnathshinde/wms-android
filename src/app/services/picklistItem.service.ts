import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";

import { API_URL } from "src/app/app.page";

@Injectable({ providedIn: "root" })
export class PicklistItemService {
	private readonly apiUrl = inject(API_URL);
	private readonly http = inject(HttpClient);

	getAll(query: string): Observable<any> {
		return this.http.get<any>(`${this.apiUrl}/picklist-items?${query}`);
	}
	search(query: string): Observable<any> {
		return this.http.get<any>(`${this.apiUrl}/picklist-items/search/records?${query}`);
	}

	bulkUpload(data: any) {
		return this.http.post(`${this.apiUrl}/picklist-items-barcode/bulk-records`, data).pipe((response) => {
			return response;
		});
	}
}
