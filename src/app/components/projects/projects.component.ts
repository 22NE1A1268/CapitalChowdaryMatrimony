
import { Component } from '@angular/core';

interface MatrimonyProfile {
    id: number;
    name: string;
    age: number;
    height: string;
    education: string;
    profession: string;
    location: string;
    image: string;
    gender: 'Bride' | 'Groom';
    verified: boolean;
}

interface SuccessStory {
    id: number;
    couple: string;
    location: string;
    story: string;
    image: string;
}

@Component({
    selector: 'app-projects',
    templateUrl: './projects.component.html',
    styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent {

    searchTerm = '';
    selectedGender = 'All';
    selectedLocation = 'All';

    profiles: MatrimonyProfile[] = [
        {
            id: 1,
            name: 'Sravani',
            age: 25,
            height: '5\'4"',
            education: 'M.Tech',
            profession: 'Software Engineer',
            location: 'Hyderabad',
            image: 'assets/images/profiles/bride-1.jpg',
            gender: 'Bride',
            verified: true
        },
        {
            id: 2,
            name: 'Karthik',
            age: 28,
            height: '5\'10"',
            education: 'B.Tech',
            profession: 'Business Analyst',
            location: 'Bengaluru',
            image: 'assets/images/profiles/groom-1.jpg',
            gender: 'Groom',
            verified: true
        },
        {
            id: 3,
            name: 'Priya',
            age: 24,
            height: '5\'3"',
            education: 'MBA',
            profession: 'HR Manager',
            location: 'Vijayawada',
            image: 'assets/images/profiles/bride-2.jpg',
            gender: 'Bride',
            verified: true
        },
        {
            id: 4,
            name: 'Arjun',
            age: 29,
            height: '5\'11"',
            education: 'M.S',
            profession: 'Full Stack Developer',
            location: 'Hyderabad',
            image: 'assets/images/profiles/groom-2.jpg',
            gender: 'Groom',
            verified: true
        }
    ];

    successStories: SuccessStory[] = [
        {
            id: 1,
            couple: 'Ravi & Sravani',
            location: 'Hyderabad',
            story: 'Two families, one beautiful connection. Their journey began with a simple introduction.',
            image: 'assets/images/stories/story-1.jpg'
        },
        {
            id: 2,
            couple: 'Arjun & Priya',
            location: 'Vijayawada',
            story: 'A wonderful match built on shared values, family traditions and mutual understanding.',
            image: 'assets/images/stories/story-2.jpg'
        }
    ];

    get filteredProfiles(): MatrimonyProfile[] {
        return this.profiles.filter(profile => {
            const matchesGender =
                this.selectedGender === 'All' ||
                profile.gender === this.selectedGender;

            const matchesLocation =
                this.selectedLocation === 'All' ||
                profile.location === this.selectedLocation;

            const search = this.searchTerm.toLowerCase().trim();

            const matchesSearch =
                !search ||
                profile.name.toLowerCase().includes(search) ||
                profile.profession.toLowerCase().includes(search) ||
                profile.education.toLowerCase().includes(search) ||
                profile.location.toLowerCase().includes(search);

            return matchesGender && matchesLocation && matchesSearch;
        });
    }

    setGender(gender: string): void {
        this.selectedGender = gender;
    }

    setLocation(location: string): void {
        this.selectedLocation = location;
    }

    clearFilters(): void {
        this.searchTerm = '';
        this.selectedGender = 'All';
        this.selectedLocation = 'All';
    }

    viewProfile(profile: MatrimonyProfile): void {
        console.log('Selected profile:', profile);
        // Connect this action to your profile details page later.
    }

    registerNow(): void {
        // Connect this action to your existing registration route.
        console.log('Registration requested');
    }
}
