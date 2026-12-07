
import { Component, OnDestroy, OnInit } from '@angular/core';
import {
    FormArray,
    FormBuilder,
    FormGroup,
    Validators
} from '@angular/forms';
import { DatastoreService, RegistrationData } from 'src/services/datastore.service';

@Component({
    selector: 'app-registration',
    templateUrl: './registration.component.html',
    styleUrls: ['./registration.component.scss']
})
export class RegistrationComponent implements OnInit, OnDestroy {

    registrationForm!: FormGroup;

    profilePreview: string | null = null;
    selectedPhotoName = '';
    submitted = false;
    successMessage = '';
    photoError = '';

    readonly maxPhotoSize = 5 * 1024 * 1024;

    constructor(private fb: FormBuilder, private dataStoreService: DatastoreService) { }

    ngOnInit(): void {
        this.registrationForm = this.fb.group({

            // PERSONAL INFORMATION
            personal: this.fb.group({
                firstName: ['', [Validators.required, Validators.minLength(2)]],
                surname: ['', Validators.required],
                dateOfBirth: ['', Validators.required],
                gender: ['', Validators.required],
                height: ['', Validators.required],
                weight: ['', Validators.required],
                caste: ['', Validators.required],
                gothram: ['', Validators.required],
                maritalStatus: ['', Validators.required],
                phone: ['', [
                    Validators.required,
                    Validators.pattern(/^[6-9]\d{9}$/)
                ]],
                email: ['', [Validators.required, Validators.email]],
                address: ['', Validators.required]
            }),

            // EDUCATION
            education: this.fb.group({
                qualification: ['', Validators.required],
                specialization: [''],
                university: [''],
                additionalEducation: ['']
            }),

            // PROFESSIONAL DETAILS
            professional: this.fb.group({
                occupationType: ['', Validators.required],
                designation: [''],
                companyName: [''],
                businessName: [''],
                businessType: [''],
                workLocation: [''],
                annualSalary: [''],
                annualBusinessIncome: ['']
            }),

            // FAMILY DETAILS
            family: this.fb.group({
                fatherName: ['', Validators.required],
                fatherOccupation: ['', Validators.required],
                motherName: ['', Validators.required],
                motherOccupation: ['', Validators.required],
                familyType: ['', Validators.required],
                familyDetails: [''],
                familyAnnualIncome: [''],
                propertyDetails: [''],
                siblings: this.fb.array([])
            }),

            // PHOTO
            profilePhoto: [null, Validators.required],

            // CONSENT
            consent: [false, Validators.requiredTrue]

        });

        this.addSibling();
    }

    get personal(): FormGroup {
        return this.registrationForm.get('personal') as FormGroup;
    }

    get education(): FormGroup {
        return this.registrationForm.get('education') as FormGroup;
    }

    get professional(): FormGroup {
        return this.registrationForm.get('professional') as FormGroup;
    }

    get family(): FormGroup {
        return this.registrationForm.get('family') as FormGroup;
    }

    get siblings(): FormArray {
        return this.family.get('siblings') as FormArray;
    }

    get occupationType(): string {
        return this.professional.get('occupationType')?.value || '';
    }

    addSibling(): void {
        this.siblings.push(
            this.fb.group({
                name: [''],
                relationship: [''],
                occupation: [''],
                currentStatus: ['']
            })
        );
    }

    removeSibling(index: number): void {
        if (this.siblings.length > 1) {
            this.siblings.removeAt(index);
        }
    }

    onPhotoSelected(event: Event): void {
        const input = event.target as HTMLInputElement;
        const file = input.files?.[0];

        this.photoError = '';
        this.successMessage = '';

        if (!file) {
            return;
        }

        if (!file.type.startsWith('image/')) {
            this.photoError = 'Please select a valid image file.';
            input.value = '';
            return;
        }

        if (file.size > this.maxPhotoSize) {
            this.photoError = 'Image size must be 5 MB or less.';
            input.value = '';
            return;
        }

        if (this.profilePreview) {
            URL.revokeObjectURL(this.profilePreview);
        }

        this.profilePreview = URL.createObjectURL(file);
        this.selectedPhotoName = file.name;

        this.registrationForm.patchValue({
            profilePhoto: file
        });

        this.registrationForm.get('profilePhoto')?.updateValueAndValidity();
    }

    removePhoto(): void {
        if (this.profilePreview) {
            URL.revokeObjectURL(this.profilePreview);
        }

        this.profilePreview = null;
        this.selectedPhotoName = '';
        this.registrationForm.patchValue({ profilePhoto: null });
        this.registrationForm.get('profilePhoto')?.markAsTouched();
    }


    onSubmit(): void {

        if (this.registrationForm.invalid) {
            this.registrationForm.markAllAsTouched();
            return;
        }

        const formData: RegistrationData = {

            // PERSONAL DETAILS
            firstName: this.personal.get('firstName')?.value || '',
            surname: this.personal.get('surname')?.value || '',
            dateOfBirth: this.personal.get('dateOfBirth')?.value || '',
            gender: this.personal.get('gender')?.value || '',
            height: this.personal.get('height')?.value || '',
            weight: Number(this.personal.get('weight')?.value || 0),
            caste: this.personal.get('caste')?.value || '',
            gothram: this.personal.get('gothram')?.value || '',
            maritalStatus: this.personal.get('maritalStatus')?.value || '',
            phone: this.personal.get('phone')?.value || '',
            email: this.personal.get('email')?.value || '',
            address: this.personal.get('address')?.value || '',

            // EDUCATION
            qualification: this.education.get('qualification')?.value || '',
            specialization: this.education.get('specialization')?.value || '',
            university: this.education.get('university')?.value || '',
            additionalEducation: this.education.get('additionalEducation')?.value || '',

            // PROFESSIONAL DETAILS
            occupationType: this.professional.get('occupationType')?.value || '',
            designation: this.professional.get('designation')?.value || '',
            companyName: this.professional.get('companyName')?.value || '',
            businessName: this.professional.get('businessName')?.value || '',
            businessType: this.professional.get('businessType')?.value || '',
            workLocation: this.professional.get('workLocation')?.value || '',
            annualSalary: Number(this.professional.get('annualSalary')?.value || 0),
            annualBusinessIncome: Number(
                this.professional.get('annualBusinessIncome')?.value || 0
            ),

            // FAMILY DETAILS
            fatherName: this.family.get('fatherName')?.value || '',
            fatherOccupation: this.family.get('fatherOccupation')?.value || '',
            motherName: this.family.get('motherName')?.value || '',
            motherOccupation: this.family.get('motherOccupation')?.value || '',
            familyType: this.family.get('familyType')?.value || '',
            familyDetails: this.family.get('familyDetails')?.value || '',
            familyAnnualIncome: Number(
                this.family.get('familyAnnualIncome')?.value || 0
            ),
            propertyDetails: this.family.get('propertyDetails')?.value || '',
            siblings: this.siblings.value,

            // PHOTO


            // CONSENT
            consent: this.registrationForm.get('consent')?.value || false
        };

        this.dataStoreService.storeRegistrationData(formData).subscribe({

            next: (response) => {
                console.log('Registration successful:', response);

                this.submitted = true;

                this.successMessage =
                    'Your registration has been submitted successfully!';

                this.registrationForm.reset();
                this.removePhoto();
                window.alert('Your registration has been submitted successfully!');
            },

            error: (error) => {
                console.error('Registration failed:', error);

                this.successMessage = '';

                this.photoError =
                    'Something went wrong while submitting your registration.';
                window.alert(
                    this.photoError + 'please try again later.');
            }

        });

    }


    ngOnDestroy(): void {
        if (this.profilePreview) {
            URL.revokeObjectURL(this.profilePreview);
        }
    }

}
