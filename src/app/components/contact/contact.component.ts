
import { Component } from '@angular/core';

@Component({
    selector: 'app-contact',
    templateUrl: './contact.component.html',
    styleUrls: ['./contact.component.scss']
})

export class ContactComponent {

    phoneNumber = '+91 7842097842';

    emailAddress = 'capitalmatrimony@gmail.com';

    facebookUrl = 'https://www.facebook.com/share/19rjyaaQYo/?mibextid=wwXIfr';

    instagramUrl = 'https://www.instagram.com/chowdarymatrimonials?psln=ZWlieWx2dnZkeGNi&utm_source=qr';

    // Country code + mobile number, digits only
    whatsappNumber = '917842097842';

    whatsappMessage =
        'Hello Capital Chowdary Matrimony, I would like to know more about your matrimonial services.';

    get whatsappLink(): string {
        return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(this.whatsappMessage)}`;
    }

}
