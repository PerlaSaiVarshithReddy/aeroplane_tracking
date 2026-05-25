const API_KEY = "02d22aff06d97adf79931f976edfc886";

async function getFlight() {

    const flightNumber = document.getElementById("flightInput").value;

    const url = `https://api.aviationstack.com/v1/flights?access_key=${API_KEY}&flight_iata=${flightNumber}`;

    const response = await fetch(url);

    const data = await response.json();

    const result = document.getElementById("result");

    if (data.data.length === 0) {
        result.innerHTML = "No flight found";
        return;
    }

    const flight = data.data[0];

    result.innerHTML = `
        <h2>Flight Details</h2>

        <p><strong>Flight:</strong> ${flight.flight.iata}</p>

        <p><strong>Airline:</strong> ${flight.airline.name}</p>

        <p><strong>Departure:</strong> ${flight.departure.airport}</p>

        <p><strong>Arrival:</strong> ${flight.arrival.airport}</p>

        <p><strong>Status:</strong> ${flight.flight_status}</p>
    `;
}