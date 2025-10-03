// Google Homepage Search Functionality

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get elements
    const searchInput = document.querySelector('.search-input');
    const searchButton = document.querySelector('.search-button');
    const luckyButton = document.querySelectorAll('.search-button')[1];
    const searchBox = document.querySelector('.search-box');

    // Function to perform Google search
    function performSearch(query, useLucky = false) {
        if (!query.trim()) {
            return; // Don't search if input is empty
        }

        const encodedQuery = encodeURIComponent(query.trim());
        let searchUrl;

        if (useLucky) {
            // I'm Feeling Lucky - redirects directly to first result
            searchUrl = `https://www.google.com/search?q=${encodedQuery}&btnI=1`;
        } else {
            // Regular Google search
            searchUrl = `https://www.google.com/search?q=${encodedQuery}`;
        }

        // Redirect to Google search
        window.location.href = searchUrl;
    }

    // Google Search button functionality
    searchButton.addEventListener('click', function(e) {
        e.preventDefault();
        const query = searchInput.value;
        performSearch(query, false);
    });

    // I'm Feeling Lucky button functionality
    if (luckyButton) {
        luckyButton.addEventListener('click', function(e) {
            e.preventDefault();
            const query = searchInput.value;
            performSearch(query, true);
        });
    }

    // Enter key functionality for search input
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            const query = searchInput.value;
            performSearch(query, false);
        }
    });

    // Add focus and hover effects to search box
    searchInput.addEventListener('focus', function() {
        searchBox.style.boxShadow = '0 2px 5px 1px rgba(64, 60, 67, 0.16)';
        searchBox.style.borderColor = 'rgba(223, 225, 229, 0)';
    });

    searchInput.addEventListener('blur', function() {
        searchBox.style.boxShadow = 'none';
        searchBox.style.borderColor = '#dfe1e5';
    });

    // Add click functionality to voice search button (placeholder)
    const voiceSearchButton = document.querySelector('.voice-search');
    if (voiceSearchButton) {
        voiceSearchButton.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Voice search functionality would be implemented here. This would require browser microphone permissions and speech recognition API.');
        });
    }

    // Add click functionality to image search button
    const imageSearchButton = document.querySelector('.image-search');
    if (imageSearchButton) {
        imageSearchButton.addEventListener('click', function(e) {
            e.preventDefault();
            const query = searchInput.value || '';
            const encodedQuery = encodeURIComponent(query.trim());
            const imageSearchUrl = `https://www.google.com/search?q=${encodedQuery}&tbm=isch`;
            window.location.href = imageSearchUrl;
        });
    }

    // Add some sample suggestions (optional enhancement)
    function addSearchSuggestions() {
        const suggestions = [
            'weather today',
            'news headlines',
            'restaurants near me',
            'python tutorial',
            'stock market'
        ];

        // Create suggestions container
        const suggestionsContainer = document.createElement('div');
        suggestionsContainer.className = 'search-suggestions';
        suggestionsContainer.style.cssText = `
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: white;
            border: 1px solid #dadce0;
            border-top: none;
            border-radius: 0 0 24px 24px;
            box-shadow: 0 4px 6px rgba(32, 33, 36, 0.28);
            max-height: 300px;
            overflow-y: auto;
            z-index: 1000;
            display: none;
        `;

        // Add suggestion items
        suggestions.forEach(suggestion => {
            const suggestionItem = document.createElement('div');
            suggestionItem.className = 'suggestion-item';
            suggestionItem.style.cssText = `
                padding: 12px 16px;
                cursor: pointer;
                font-size: 14px;
                color: #202124;
                border-bottom: 1px solid #f1f3f4;
            `;
            suggestionItem.textContent = suggestion;
            
            suggestionItem.addEventListener('click', function() {
                searchInput.value = suggestion;
                suggestionsContainer.style.display = 'none';
                performSearch(suggestion, false);
            });

            suggestionItem.addEventListener('mouseenter', function() {
                this.style.backgroundColor = '#f8f9fa';
            });

            suggestionItem.addEventListener('mouseleave', function() {
                this.style.backgroundColor = 'white';
            });

            suggestionsContainer.appendChild(suggestionItem);
        });

        // Insert suggestions container
        const searchContainer = document.querySelector('.search-container');
        searchContainer.style.position = 'relative';
        searchContainer.appendChild(suggestionsContainer);

        // Show/hide suggestions based on input focus
        searchInput.addEventListener('focus', function() {
            if (this.value.trim() === '') {
                suggestionsContainer.style.display = 'block';
            }
        });

        searchInput.addEventListener('blur', function() {
            // Delay hiding to allow clicking on suggestions
            setTimeout(() => {
                suggestionsContainer.style.display = 'none';
            }, 200);
        });

        searchInput.addEventListener('input', function() {
            if (this.value.trim() === '') {
                suggestionsContainer.style.display = 'block';
            } else {
                suggestionsContainer.style.display = 'none';
            }
        });
    }

    // Initialize search suggestions
    addSearchSuggestions();

    // Add keyboard navigation for suggestions
    document.addEventListener('keydown', function(e) {
        const suggestionsContainer = document.querySelector('.search-suggestions');
        if (suggestionsContainer && suggestionsContainer.style.display === 'block') {
            const suggestions = suggestionsContainer.querySelectorAll('.suggestion-item');
            let activeIndex = -1;
            
            suggestions.forEach((item, index) => {
                if (item.style.backgroundColor === 'rgb(248, 249, 250)') {
                    activeIndex = index;
                }
            });

            if (e.key === 'ArrowDown') {
                e.preventDefault();
                activeIndex = Math.min(activeIndex + 1, suggestions.length - 1);
                updateActiveSuggestion(suggestions, activeIndex);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                activeIndex = Math.max(activeIndex - 1, -1);
                updateActiveSuggestion(suggestions, activeIndex);
            } else if (e.key === 'Enter' && activeIndex >= 0) {
                e.preventDefault();
                suggestions[activeIndex].click();
            }
        }
    });

    function updateActiveSuggestion(suggestions, activeIndex) {
        suggestions.forEach((item, index) => {
            if (index === activeIndex) {
                item.style.backgroundColor = '#f8f9fa';
            } else {
                item.style.backgroundColor = 'white';
            }
        });
    }
});

// Additional utility functions
function clearSearchInput() {
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
    }
}

// Add a small animation effect when buttons are clicked
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('search-button') || 
        e.target.classList.contains('voice-search') || 
        e.target.classList.contains('image-search')) {
        e.target.style.transform = 'scale(0.95)';
        setTimeout(() => {
            e.target.style.transform = 'scale(1)';
        }, 100);
    }
});
