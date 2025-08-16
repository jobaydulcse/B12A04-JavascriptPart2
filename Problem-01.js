function totalFine(fare) {
  if (typeof fare !== "number" || fare <= 0) {
    return "Invalid";
  }
  const surcharge = fare * 0.2;
  const total = fare + surcharge + 30;
  return total;
}
