# Type-racer
A typing speed game where a car races along a night-time city road. Every letter you type drives the car forward. Finish the paragraph before the 60 seconds run out to win!

Built with plain HTML, CSS and JavaScript. No frameworks, no installs.


<img class="img" src="image.png" alt="img">


#Features
- A car that moves forward as you type
- 60 second countdown timer
- Correct letters turn blue, mistakes turn red
- Backspace works, and it takes the mistake away too
- Live stats: Time left, Mistakes, WPM (words per minute) and CPM   (characters per minute)
- A random paragraph every game
- "Try again" button to restart any time
- Win message if you finish, lose message if time runs out

#How it works
-The paragraph is split into single letters, and each letter sits in its own <span>.
-Every time you type, the game checks your letter against the  paragraph and adds a correct or incorrect class, which sets the color.
-The car's position is calculated from how far through the paragraph you are: progress = letters typed ÷ total letters
-WPM = (correct letters ÷ 5) ÷ minutes passed
-CPM = correct letters typed