function calculateBMI(weight, height) {
  return weight / (height * height);
}

function getCategory(bmi) {
  if (bmi < 18.5) {
    return { name: 'Underweight', cssClass: 'underweight' };
  } else if (bmi < 25) {
    return { name: 'Normal weight', cssClass: 'normal' };
  } else if (bmi < 30) {
    return { name: 'Overweight', cssClass: 'overweight' };
  } else {
    return { name: 'Obese', cssClass: 'obese' };
  }
}

module.exports = { calculateBMI, getCategory };