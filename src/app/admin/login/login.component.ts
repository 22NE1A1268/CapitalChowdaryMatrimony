import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

    adminLoginForm!: FormGroup;

    showPassword = false;
    isLoading = false;
    loginError = '';


    constructor(private fb: FormBuilder, private router: Router) { }

    ngOnInit(): void {

        this.adminLoginForm = this.fb.group({
            adminUserName: new FormControl(null, [Validators.required]),
            adminPassword: new FormControl(null, [Validators.required])
        });
    }


    onClickSubmit() {

        const userName = this.adminLoginForm.get('adminUserName')?.value;
        const password = this.adminLoginForm.get('adminPassword')?.value;

        console.log("Username:", userName);
        console.log("Password:", password);

        if (userName === 'CCPRamesh' && password === 'CCPRamesh@123') {

            this.adminLoginForm.reset();
            this.textToSpeech();

            setTimeout(() => {
                this.router.navigate(['/admin-login/dashboard']);
            }, 5000);
        } else {
            console.log("Form Invalid");
        }


    }

    textToSpeech() {


        const text = "Welcome to Capital Chowdary Matrimony Admin Panel. @Ramesh  CEO";

        const speech = new SpeechSynthesisUtterance(text);
        speech.lang = 'en-IN';
        speech.rate = 0.8;
        speech.pitch = 0.9;

        window.speechSynthesis.speak(speech);
    }

    togglePasswordVisibility(): void {
        this.showPassword = !this.showPassword;
    }
}
