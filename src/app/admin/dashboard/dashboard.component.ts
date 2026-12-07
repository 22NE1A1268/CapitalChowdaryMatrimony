
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { DatastoreService } from 'src/services/datastore.service';


interface Registration {
    id: string;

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
    address: string;

    qualification: string;
    specialization?: string;
    university?: string;
    additionalEducation?: string;

    occupationType: string;
    designation: string;
    companyName: string;
    businessName?: string;
    businessType?: string;
    workLocation: string;
    annualSalary: number;
    annualBusinessIncome?: number;

    fatherName: string;
    fatherOccupation: string;
    motherName: string;
    motherOccupation: string;
    familyType: string;
    familyDetails: string;
    familyAnnualIncome: number;
    propertyDetails: string;
    siblings: any[];
}

interface DetailField {
    label: string;
    value: any;
}

@Component({
    selector: 'app-dashboard',
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit, OnDestroy {

    currentYear = new Date().getFullYear();

    registrations: Registration[] = [];
    filteredRegistrations: Registration[] = [];

    selectedRegistration: Registration | null = null;

    searchText = '';

    loading = false;
    errorMessage = '';

    currentPage = 1;
    itemsPerPage = 10;

    private subscription?: Subscription;

    constructor(private dataService: DatastoreService) { }

    ngOnInit(): void {
        this.loadRegistrations();
    }

    ngOnDestroy(): void {
        this.subscription?.unsubscribe();
    }

    // LOAD REGISTRATIONS
    loadRegistrations(): void {
        this.loading = true;
        this.errorMessage = '';

        this.subscription = this.dataService
            .getRegistrationData()
            .subscribe({
                next: (data: any) => {

                    if (Array.isArray(data)) {
                        this.registrations = data.map((user: any, index: number) => ({
                            ...user,
                            id: user.id || String(index)
                        }));

                    } else if (data && typeof data === 'object') {
                        this.registrations = Object.entries(data).map(
                            ([id, user]: [string, any]) => ({
                                ...user,
                                id
                            })
                        );

                    } else {
                        this.registrations = [];
                    }

                    this.applySearch();
                    this.loading = false;
                },

                error: (error: any) => {
                    console.error('Registration loading error:', error);
                    this.errorMessage = 'Unable to load registrations. Please try again.';
                    this.loading = false;
                }
            });
    }

    // TOTAL REGISTRATIONS
    get totalRegistrations(): number {
        return this.registrations.length;
    }

    // FILTERED REGISTRATIONS
    applySearch(): void {
        const search = this.searchText.trim().toLowerCase();

        if (!search) {
            this.filteredRegistrations = [...this.registrations];
        } else {
            this.filteredRegistrations = this.registrations.filter(user => {
                const searchableValues = [
                    user.firstName,
                    user.surname,
                    user.phone,
                    user.email,
                    user.gender,
                    user.caste,
                    user.gothram,
                    user.qualification,
                    user.specialization,
                    user.occupationType,
                    user.designation,
                    user.companyName,
                    user.workLocation,
                    user.maritalStatus,
                    user.address
                ];

                return searchableValues.some(value =>
                    String(value ?? '').toLowerCase().includes(search)
                );
            });
        }

        this.currentPage = 1;
    }

    // PAGINATION
    get totalPages(): number {
        return Math.ceil(
            this.filteredRegistrations.length / this.itemsPerPage
        );
    }

    get paginatedRegistrations(): Registration[] {
        const startIndex = (this.currentPage - 1) * this.itemsPerPage;

        return this.filteredRegistrations.slice(
            startIndex,
            startIndex + this.itemsPerPage
        );
    }

    get startRecord(): number {
        return this.filteredRegistrations.length === 0
            ? 0
            : (this.currentPage - 1) * this.itemsPerPage + 1;
    }

    get endRecord(): number {
        return Math.min(
            this.currentPage * this.itemsPerPage,
            this.filteredRegistrations.length
        );
    }

    get pages(): number[] {
        return Array.from(
            { length: this.totalPages },
            (_, index) => index + 1
        );
    }

    changePage(page: number): void {
        if (page >= 1 && page <= this.totalPages) {
            this.currentPage = page;
        }
    }

    // USER NAME
    getName(user: Registration): string {
        return `${user.firstName || ''} ${user.surname || ''}`.trim() || 'Unknown User';
    }

    // USER INITIAL
    getInitial(user: Registration): string {
        return user.firstName?.charAt(0)?.toUpperCase() || 'U';
    }

    // PHONE NUMBER
    getPhone(user: Registration): string {
        return user.phone || 'Not provided';
    }

    // CALL LINK
    getCallLink(user: Registration): string {
        return user.phone ? `tel:${user.phone}` : '';
    }

    // VIEW DETAILS
    viewRegistration(user: Registration): void {
        this.selectedRegistration = user;
    }

    // CLOSE DETAILS
    closeDetails(): void {
        this.selectedRegistration = null;
    }

    // FORMAT VALUES
    formatValue(value: any): string {
        if (value === null || value === undefined || value === '') {
            return 'Not provided';
        }

        if (Array.isArray(value)) {
            if (value.length === 0) {
                return 'Not provided';
            }

            return value.map(item => {
                if (typeof item === 'object' && item !== null) {
                    return Object.entries(item)
                        .map(([key, val]) => `${key}: ${val ?? 'Not provided'}`)
                        .join(', ');
                }

                return String(item);
            }).join(' | ');
        }

        if (typeof value === 'object') {
            return Object.entries(value)
                .map(([key, val]) => `${key}: ${val ?? 'Not provided'}`)
                .join(', ');
        }

        return String(value);
    }

    // PERSONAL DETAILS
    get personalDetails(): DetailField[] {
        const user = this.selectedRegistration;

        if (!user) return [];

        return [
            { label: 'First Name', value: user.firstName },
            { label: 'Surname', value: user.surname },
            { label: 'Date of Birth', value: user.dateOfBirth },
            { label: 'Gender', value: user.gender },
            { label: 'Height', value: user.height },
            { label: 'Weight', value: user.weight },
            { label: 'Caste', value: user.caste },
            { label: 'Gothram', value: user.gothram },
            { label: 'Marital Status', value: user.maritalStatus },
            { label: 'Phone', value: user.phone },
            { label: 'Email', value: user.email },
            { label: 'Address', value: user.address }
        ];
    }

    // EDUCATION DETAILS
    get educationDetails(): DetailField[] {
        const user = this.selectedRegistration;

        if (!user) return [];

        return [
            { label: 'Qualification', value: user.qualification },
            { label: 'Specialization', value: user.specialization },
            { label: 'University', value: user.university },
            { label: 'Additional Education', value: user.additionalEducation }
        ];
    }

    // PROFESSIONAL DETAILS
    get professionalDetails(): DetailField[] {
        const user = this.selectedRegistration;

        if (!user) return [];

        return [
            { label: 'Occupation Type', value: user.occupationType },
            { label: 'Designation', value: user.designation },
            { label: 'Company Name', value: user.companyName },
            { label: 'Business Name', value: user.businessName },
            { label: 'Business Type', value: user.businessType },
            { label: 'Work Location', value: user.workLocation },
            { label: 'Annual Salary', value: user.annualSalary },
            { label: 'Annual Business Income', value: user.annualBusinessIncome }
        ];
    }

    // FAMILY DETAILS
    get familyDetailsList(): DetailField[] {
        const user = this.selectedRegistration;

        if (!user) return [];

        return [
            { label: 'Father Name', value: user.fatherName },
            { label: 'Father Occupation', value: user.fatherOccupation },
            { label: 'Mother Name', value: user.motherName },
            { label: 'Mother Occupation', value: user.motherOccupation },
            { label: 'Family Type', value: user.familyType },
            { label: 'Family Details', value: user.familyDetails },
            { label: 'Family Annual Income', value: user.familyAnnualIncome },
            { label: 'Property Details', value: user.propertyDetails },
            { label: 'Siblings', value: user.siblings }
        ];
    }
}
