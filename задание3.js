async function getCurrency() {
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = 'Загружаю...';
    try {
        const proxy = 'https://corsproxy.io/?';
        const url = 'https://belarusbank.by/ru/33139/forDevelopers';
        
        const response = await fetch(proxy + encodeURIComponent(url));
        const data = await response.json();
        
        const kurs = data[0];
        
        resultDiv.innerHTML = `
            <strong>Курсы валют в Минске:</strong><br><br>
            💵 USD: ${kurs.USD_in} / ${kurs.USD_out}<br>
            💶 EUR: ${kurs.EUR_in} / ${kurs.EUR_out}<br>
            ₽ RUB: ${kurs.RUB_in} / ${kurs.RUB_out}
        `;
        
    } catch (error) {
        resultDiv.innerHTML = `
            API не доступен.<br>
            Попробуйте установить расширение "CORS Unblock" для браузера.
        `;
    }
}