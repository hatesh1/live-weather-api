async function weather(event) {
    event.preventDefault()

    let city = document.getElementById("city").value
    let result = document.getElementById("result")

    const apiKey = "8798a4d323e95b679a80a9601d290716"

    try {
        let response = await axios.get(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        )

        console.log(response)

        let data = response.data

        result.innerHTML = `
                    <h2>${data.name}</h2>
                    <h3>${data.sys.country}</h3>

                    <div class="temp-display">${Math.round(data.main.temp)}°C</div>
                    <p class="weather-desc">${data.weather[0].description}</p>
                `
    } catch (error) {
        result.innerHTML = `<p class="error-msg">City not found ❌</p>`
    }
}