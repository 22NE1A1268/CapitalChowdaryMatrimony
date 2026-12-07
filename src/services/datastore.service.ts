import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

export interface RegistrationData {

    firstName: string;
    surname: string;
    dateOfBirth: string;
    gender: string;
    height: string;
    weight: number;
    caste: string;
    gothram: string;
    maritalStatus: string;
    phone: string;
    email: string;
    address: string


    // EDUCATION

    qualification: string;
    specialization?: string;
    university?: string;
    additionalEducation?: string;

    // PROFESSIONAL DETAILS

    occupationType: string;
    designation: string;
    companyName: string;
    businessName?: string;
    businessType?: string;
    workLocation: string;
    annualSalary: number;
    annualBusinessIncome?: number;


    // FAMILY DETAILS

    fatherName: string;
    fatherOccupation: string;
    motherName: string;
    motherOccupation: string;
    familyType: string;
    familyDetails: string;
    familyAnnualIncome: number;
    propertyDetails: string;
    siblings: any[];


    // PHOTO
    
    // CONSENT
    consent: boolean;
}


@Injectable({
    providedIn: 'root'
})
export class DatastoreService {

    constructor(private httpAPI: HttpClient) { }


    storeRegistrationData(data: RegistrationData) {
        const fireBaseAPI = 'https://ccmatrimony-a8a8e-default-rtdb.firebaseio.com/registration.json';
        return this.httpAPI.post(fireBaseAPI, data);
    }

    getRegistrationData() {
        const fireBaseAPI = 'https://ccmatrimony-a8a8e-default-rtdb.firebaseio.com/registration.json';
        return this.httpAPI.get(fireBaseAPI);
    }
}
