const API_KEY = process.env.REACT_APP_CURRENCY_API_KEY || 'your_api_key_here';

export const currencyService = {
    async getExchangeRates(baseCurrency = 'USD') {
        try {
            const response = await fetch(
                `https://api.exchangerate-api.com/v4/latest/${baseCurrency}`
            );
            const data = await response.json();
            return data.rates;
        } catch (error) {
            console.error('Error fetching exchange rates:', error);
            return null;
        }
    },

    async convertCurrency(amount, fromCurrency, toCurrency) {
        try {
            const rates = await this.getExchangeRates(fromCurrency);
            if (rates && rates[toCurrency]) {
                return amount * rates[toCurrency];
            }
            return null;
        } catch (error) {
            console.error('Error converting currency:', error);
            return null;
        }
    }
};
