// Use the same translated prompt on the board and at the writing desk.
function sessionPrompt({e,n,isDuru}){
 return txt(isDuru?duruPrompts[n]||duruPrompts[0]:e.intro)
}
