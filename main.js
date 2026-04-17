function openSesame() {
    let carCounter = 20
    const carMax = 25

    while(carCounter < carMax) {
        window.alert("Car Number: " + carCounter + " is entering")
        carCounter += 1;
    }

    window.alert("Garage Full !!! :(");
}