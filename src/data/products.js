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
        description: 'This broad cock have a strong emotional intelligence, balance diet, and is good source of protein. This can also be cooked in medium to low heat when cooked as adobo.',
        shortDescription: 'White kelso broad cock with strong sense of humor and have a healthy lifestyle.',
        age: '7 months',
        weight: 'Not provided',
        images: [demoImage, imageTwo],
        videoUrl: '',
        status: 'Available',
        featured: true,
        dateAdded: '2026-12-01',
        additionalSpecifications: {
            'Listing type': 'For Sale'
        }
    },
    {
        id: 2,
        slug: 'sbr',
        name: 'Super Brown Red',
        breed: 'SBR',
        price: 3000,
        description: 'Advanced gamefowl for AI Fighting, this gamefowl can be used as an AI Agent to learn how to cook tinola and other dishes. Beside with that, this gamefowl also know how to sort an unsorted array with O(1) time and space complexity.',
        shortDescription: 'Super Brown Red gamefowl with AI Integration and Data Visualization.',
        age: '8 Months',
        weight: 'Not provided',
        images: [imageTwo, demoImage],
        videoUrl: '',
        status: 'Available',
        featured: true,
        dateAdded: '2026-11-25',
        additionalSpecifications: {
            'Listing type': 'For Sale'
        }
    },
    {
        id: 3,
        slug: 'sweater-01',
        name: 'Sweater',
        breed: 'Sweater',
        price: 2500,
        description: 'Breed to stand a cold weather especially every Christmass season. This gamefowl is also better when cooked as fried due to its tender and soft meat.',
        shortDescription: 'Sweater gamefowl for cold weather. Can be used as shirt or food.',
        age: '6 Months',
        weight: 'Not provided',
        images: [demoImage],
        videoUrl: '',
        status: 'Available',
        featured: false,
        dateAdded: '2026-11-18',
        additionalSpecifications: {
            'Listing type': 'For Sale'
        }
    }
]