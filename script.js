// Function jo Find Ride button click hone par chalegi
function findRide() {
    // 1. Input fields ki values haasil karna
    const pickup = document.getElementById('pickup').value;
    const dropoff = document.getElementById('dropoff').value;
    const resultDiv = document.getElementById('ride-result'); // Naya result element

    // 2. Checking agar input khaali hain
    if (pickup === "" || dropoff === "") {
        resultDiv.innerHTML = "<h3>🚨 Please enter both Pickup and Drop-off locations.</h3>";
        resultDiv.style.color = '#FF4500';
        return;
    }

    // 3. Fake Fare Calculation (Front-end Demo)
    // Hum sirf dikhane ke liye random fare generate kar rahe hain
    const baseFare = 200; // Rs 200 base fare
    const distanceFactor = Math.floor(Math.random() * 50) + 10; // Random factor for distance
    const totalFare = baseFare + distanceFactor * 10; 
    
    // 4. Result dikhana
    resultDiv.innerHTML = `
        <h3>✅ Fare Calculated Successfully!</h3>
        <p>Your Estimated Fare for the trip from <b>${pickup}</b> to <b>${dropoff}</b> is:</p>
        <p class="fare-amount">Rs. ${totalFare.toLocaleString()}</p>
        <button class="book-final-btn" onclick="bookRide()">Book Trevo Now</button>
    `;
    resultDiv.style.color = '#333';
}

// Function jo Book Trevo Now button click hone par chalegi
function bookRide() {
    const resultDiv = document.getElementById('ride-result');
    const pickup = document.getElementById('pickup').value;
    const dropoff = document.getElementById('dropoff').value;

    // Displaying a final success message (Actual booking process would be handled by the backend)
    resultDiv.innerHTML = `
        <h3>🎉 Booking Confirmed!</h3>
        <p>Your Trevo ride from <b>${pickup}</b> to <b>${dropoff}</b> has been booked.</p>
        <p>Your driver will arrive shortly!</p>
        <button class="call-btn" onclick="alert('Driver is being contacted! Status updated in your app.')">📞 Call Driver</button>
    `;
    resultDiv.style.backgroundColor = '#f7fff7'; // Light green background for confirmation
    resultDiv.style.border = '1px solid #4CAF50'; // Green border
}