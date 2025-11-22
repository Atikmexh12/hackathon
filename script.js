document.addEventListener('DOMContentLoaded', function() {
    const storiesContainer = document.querySelector('section.grid');
    const storyForm = document.getElementById('storyForm');

    // Sample stories - in a real app these would come from an API
    const stories = [
        {
            title: "Mobile Clinics in Rural Africa",
            description: "Telemedicine apps are connecting remote villages with doctors via mobile phones, reducing child mortality by 30%.",
            image: "http://static.photos/medical/640x360/1",
            tags: ["Healthcare", "Mobile", "Africa"]
        },
        {
            title: "AI for Disaster Response",
            description: "Machine learning algorithms are helping predict natural disasters and optimize relief efforts worldwide.",
            image: "http://static.photos/technology/640x360/2",
            tags: ["AI", "Disaster Relief"]
        },
        {
            title: "Solar-Powered Learning",
            description: "Solar-powered tablets are bringing education to off-grid communities in Southeast Asia.",
            image: "http://static.photos/education/640x360/3",
            tags: ["Education", "Renewable Energy"]
        },
        {
            title: "Blockchain for Fair Trade",
            description: "Distributed ledger technology ensures farmers receive fair compensation for their crops.",
            image: "http://static.photos/agriculture/640x360/4",
            tags: ["Blockchain", "Economics"]
        },
        {
            title: "VR for PTSD Therapy",
            description: "Virtual reality is helping veterans overcome trauma through controlled exposure therapy.",
            image: "http://static.photos/medical/640x360/5",
            tags: ["VR", "Mental Health"]
        },
        {
            title: "Crowdsourcing Clean Water",
            description: "An app maps clean water sources and reports contamination in real-time across India.",
            image: "http://static.photos/water/640x360/6",
            tags: ["App", "Environment"]
        }
    ];

    // Render stories
    stories.forEach(story => {
        const storyElement = document.createElement('div');
        storyElement.className = 'story-card bg-white rounded-xl overflow-hidden shadow-md';
        storyElement.innerHTML = `
            <img src="${story.image}" alt="${story.title}" class="w-full h-48 object-cover">
            <div class="p-6">
                <div class="flex flex-wrap gap-2 mb-3">
                    ${story.tags.map(tag => `<span class="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">${tag}</span>`).join('')}
                </div>
                <h3 class="text-xl font-bold text-gray-800 mb-2">${story.title}</h3>
                <p class="text-gray-600">${story.description}</p>
            </div>
        `;
        storiesContainer.appendChild(storyElement);
    });

    // Handle form submission
    storyForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            story: document.getElementById('story').value
        };

        // In a real app, you would send this to a server
        alert('Thank you for sharing your story! We\'ll review it and add it to our collection.');
        storyForm.reset();
    });
});