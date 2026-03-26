for (let index = 0; index < 1; index++) {
    basic.showString("EEEE")
}
basic.forever(function () {
    basic.showNumber(67)
    music.play(music.stringPlayable("C5 B A G A A A A ", 120), music.PlaybackMode.InBackground)
})
