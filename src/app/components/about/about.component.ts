import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
    selector: 'app-about',
    templateUrl: './about.component.html',
    styleUrls: ['./about.component.scss']
})
export class AboutComponent {

    constructor(private domSanitizer: DomSanitizer) { }

    mapUrl!: SafeResourceUrl;

    ngOnInit(): void {
        const mapSrc = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3466.5778058848136!2d80.04480565991517!3d16.236206212058313!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4a81efb5053719%3A0x68886911a98ec1c5!2sCAPITAL%20CHOWDARY%20MATRIMONY!5e1!3m2!1sen!2sin!4v1796636233237!5m2!1sen!2sin";
        this.mapUrl = this.domSanitizer.bypassSecurityTrustResourceUrl(mapSrc);
    }

}
