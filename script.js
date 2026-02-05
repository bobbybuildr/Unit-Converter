const conversions = [
  {
    name: "Length (Metres/Feet)",
    unit1: "metres",
    unit2: "feet",
    conversionValue: 3.28084
  },
  {
    name: "Volume (Litres/Gallons)",
    unit1: "litres",
    unit2: "gallons",
    conversionValue: 0.264172
  },
  {
    name: "Mass (Kilograms/Pounds)",
    unit1: "kilos",
    unit2: "pounds",
    conversionValue: 2.20462
  }
]

const wrapper = document.getElementById("conversions-wrapper")
const convertBtn = document.getElementById("convert-btn")

convertBtn.addEventListener("click", () => {
  const numberToConvert = document.getElementById("input-value").value
  if (numberToConvert) {
    renderConversions(numberToConvert)
  }
})

function renderConversions(num) {
  let conversionElements = ""

  for (let i = 0; i < conversions.length; i++) {
    conversionElements += `<div class="conversion-element">
    <h2>${conversions[i].name}</h2>
    <p>${num} ${conversions[i].unit1} = ${(conversions[i].conversionValue * num).toFixed(3)} ${conversions[i].unit2} | 
    ${num} ${conversions[i].unit2} = ${(num / conversions[i].conversionValue).toFixed(3)} ${conversions[i].unit1}</p>
    </div>`
  }

  wrapper.innerHTML = conversionElements
}

renderConversions(1)

