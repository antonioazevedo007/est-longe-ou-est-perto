basic.forever(function () {
    led.plotBarGraph(
    maqueenPlusV2.readUltrasonic(DigitalPin.P13, DigitalPin.P14),
    150
    )
})
