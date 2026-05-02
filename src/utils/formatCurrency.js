export const formatCurrency = (amount, currency = 'USD') => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency,
    }).format(amount);
};

export const formatDate = (date) => {
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    }).format(new Date(date));
};

export const categorizeTransaction = (description) => {
    const categories = {
        food: ['food', 'restaurant', 'grocery', 'cafe', 'lunch', 'dinner'],
        transport: ['gas', 'uber', 'taxi', 'bus', 'train', 'transit'],
        entertainment: ['movie', 'game', 'concert', 'show'],
        utilities: ['electric', 'water', 'internet', 'phone'],
    };

    const lowerDesc = description.toLowerCase();
    for (const [category, keywords] of Object.entries(categories)) {
        if (keywords.some(keyword => lowerDesc.includes(keyword))) {
            return category;
        }
    }
    return 'other';
};
