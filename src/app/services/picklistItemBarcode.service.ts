import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";

import { API_URL } from "src/app/app.page";

@Injectable({ providedIn: "root" })
export class PicklistItemBarcodeService {
	private readonly apiUrl = inject(API_URL);
	private readonly http = inject(HttpClient);

	getAll(query: string): Observable<any> {
		return this.http.get<any>(`${this.apiUrl}/picklist-items-barcode?${query}`);
	}
	search(query: string): Observable<any> {
		return this.http.get<any>(`${this.apiUrl}/picklist-items-barcode/search/records?${query}`);
	}
	delete(id: any): Observable<any> {
		return this.http.delete<any>(`${this.apiUrl}/picklist-items-barcode/${id}`).pipe((response) => {
			return response;
		});
	}
}
