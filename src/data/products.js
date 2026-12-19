// DEMONSTRATION CONTENT ONLY. Replace names, photos, prices, specs and status with verified inventory.

const demoImage = '/images/rooster-placeholder.svg'
const imageTwo = '/images/manokplaceholder.png'

export const products = [
    {
        id: 1,
        slug: 'white-kelso',
        name: 'White Kelso',
        breed: 'Kelso',
        price: 2000,
        description: 'This is sample listing copy for demonstration purposes. Add a factual description of the bird, its temperament, lineage information where appropriate, and any details a prospective buyer should know.',
        shortDescription: 'Demonstration listing with editable description and specifications.',
        age: '7 months',
        weight: 'Not provided',
        images: [demoImage, imageTwo],
        videoUrl: '',
        status: 'Available',
        featured: true,
        dateAdded: '2026-12-01',
        additionalSpecifications: {
            'Listing type': 'Demonstration content'
        }
    },
    {
        id: 2,
        slug: 'sbr-kelso',
        name: 'SBR Kelso',
        breed: 'SBR · Kelso',
        price: 3000,
        description: 'A second example listing. Replace this description with verified information about this individual rooster. Do not publish unconfirmed age, weight, health, or pedigree claims.',
        shortDescription: 'A sample rooster profile ready for your real inventory details.',
        age: 'Not provided',
        weight: 'Not provided',
        images: [imageTwo, demoImage],
        videoUrl: '',
        status: 'Available',
        featured: true,
        dateAdded: '2026-11-25',
        additionalSpecifications: {
            'Listing type': 'Demonstration content'
        }
    },
    {
        id: 3,
        slug: 'sweater-01',
        name: 'Sweater',
        breed: 'Seater',
        price: 2500,
        description: 'Demonstration content only. Add the rooster’s actual breed or variety, distinguishing characteristics, and any relevant details before publishing.',
        shortDescription: 'Example catalog entry; all product details are placeholders.',
        age: 'Not provided',
        weight: 'Not provided',
        images: [demoImage],
        videoUrl: '',
        status: 'Reserved',
        featured: false,
        dateAdded: '2026-11-18',
        additionalSpecifications: {
            'Listing type': 'Demonstration content'
        }
    }
]