const konamiCode = ['up', 'up', 'down', 'down', 'left', 'right', 'left', 'right', 'b', 'a', 'Enter'];
let konamiCodePosition = 0;
let lastKeyPressTime = 0;
const TIMEOUT = 3000; // 3 seconds timeout

document.addEventListener('keydown', function(e) {
    const currentTime = Date.now();
    const key = e.key.toLowerCase();

    // Only check timeout if we've started the sequence
    if (konamiCodePosition > 0 && currentTime - lastKeyPressTime > TIMEOUT) {
        konamiCodePosition = 0;
        console.log('Sequence reset due to timeout');
    }
    lastKeyPressTime = currentTime;

    if (key === konamiCode[konamiCodePosition]) {
        konamiCodePosition++;
        
        // Output to console for correct key press
        console.log(`Correct key pressed: ${key}`);
        console.log(`Progress: ${konamiCodePosition}/${konamiCode.length}`);

        if (konamiCodePosition === konamiCode.length) {
            console.log('Konami code complete! Redirecting...');
            window.location.href = "https://trtmn.io/WTF";
            konamiCodePosition = 0;
        }
    } else {
        if (konamiCodePosition > 0) {
            console.log(`Wrong key pressed: ${key}. Sequence reset.`);
        }
        konamiCodePosition = 0;
    }
}); 