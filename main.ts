radio.setFrequencyBand(9)
radio.setTransmitPower(4)
let actualLight: number = 0;
let referenceLight: number = 0;
const thresholdLight: number = 30;
type States = "end"; "ready"; "running"

basic.pause(1000)

for (let i = 1; i < 6; i += 1) {
    referenceLight += input.lightLevel()
}

referenceLight /= 5

basic.forever(function () {
    actualLight = input.lightLevel()
    if (actualLight < referenceLight - thresholdLight) {
        
    }
    else {
        
    }
})
radio.setGroup(64)

input.onButtonPressed(Button.A, function() {
    
    radio.sendValue("start", 0)
})



radio.onReceivedValue(function(name: string, value: number) {
    if (name === "start" && value === 1) {
        let States = "running"
    }
})