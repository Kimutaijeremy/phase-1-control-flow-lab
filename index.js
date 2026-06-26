function scuberGreetingForFeet(rideDistance) {
  if (rideDistance <= 400) {
    return ('This one is on me!')
  }else if (rideDistance >= 401 && rideDistance <= 2000) {
    return ('That will be twenty bucks.')
  }else if (rideDistance >= 2001 && rideDistance <= 2500) {
    return ('I will gladly take your thirty bucks.')
  }else if (rideDistance >=2501) {
    return ('No can do.')
  }
}
function ternaryCheckCity(city) {
  return city === "NYC" ? "Ok, sounds good." : "No go.";
}
function switchOnCharmFromTip(tip) {
  switch (tip) {
    case "generous":
      return "Thank you so much.";
    case "not as generous":
      return "Thank you.";
    default:
      return "Bye.";
  }
}
