const body = document.querySelector("body");

const nominalYearOne = body.querySelector("#nominalYearOne");
const nominalYearTwo = body.querySelector("#nominalYearTwo");
const inflationRate = body.querySelector("#inflationRate");

let oldWage = 33000 || 0;
let newWage = 35000 || 0;
let inflation = 4;
let nominalWagePercentage;
let realChangePercentage;
let realWage;

nominalYearOne.addEventListener("input", () => {
  oldWage = parseFloat(nominalYearOne.value);
  nominalChangeFunc(oldWage, newWage);
});

nominalYearTwo.addEventListener("input", () => {
  newWage = parseFloat(nominalYearTwo.value);
  nominalChangeFunc(oldWage, newWage);
});

inflationRate.addEventListener("input", () => {
  inflation = parseFloat(inflationRate.value);
  realValueFunc(newWage, inflation);
});

const headResult = body.querySelector("#headResult");

function headResultFunc(_data = []) {
  const arrOfData = [
    {
      label: "Nominal wage rise",
      head: `${nominalWagePercentage.toFixed(2)}%`,
      color: `${nominalWagePercentage < 0 ? `text-rose-500` : `text-teal-500`}`,
    },
    {
      label: "Real wage change",
      head: `${realChangePercentage.toFixed(2)}%`,
      color: `${realChangePercentage < 0 ? `text-rose-500` : `text-teal-500`}`,
    },
    {
      label: "Inflation rate",
      head: `${inflation.toFixed(2)}%`,
    },
    {
      label: "Real wage (year 2)",
      head: `₹${realWage.toFixed(0)}`,
    },
  ];

  headResult.innerHTML = "";

  headResult.innerHTML = `
        ${arrOfData
          ?.map(
            (list) => `
            <div class="">
                <label for="">${list.label}</label>
                <h1 class="${list?.color}">${list.head}</h1>
            </div>
        `,
          )
          .join("")}
    `;
}

const nominalChange = body.querySelector("#nominalChange > div");
const realValue = body.querySelector("#realValue > div");
const realChange = body.querySelector("#realChange > div");
const conclusion = body.querySelector("#conclusion");

function nominalChangeFunc(_old, _new) {
  nominalChange.innerHTML = "";

  nominalWagePercentage = ((_new - _old) / _old) * 100 || 0;

  nominalChange.innerHTML = `
        <p>
            = ((${_new} − ${_old}) / ${_old}) × 100
        </p>
        <p>= ${nominalWagePercentage.toFixed(2)}%</p>
    `;

  realValueFunc(_new, inflation);
}

function realValueFunc(_new, _inflation) {
  realValue.innerHTML = "";

  realWage = _new / (1 + _inflation / 100) || 0;
  // console.info(realWage)

  realValue.innerHTML = `
        <p>= ${_new} ÷ (1 + ${_inflation}/100)</p>
        <p>= ₹${realWage.toFixed(0)}</p>
    `;

  realChangeFunc(realWage, oldWage);
}

function realChangeFunc(_real, _old) {
  realChange.innerHTML = "";

  realChangePercentage = ((_real - _old) / _old) * 100 || 0;

  realChange.innerHTML = `
        <p>= ((${Math.round(_real)} − ${_old}) / ${_old}) × 100</p>
        <p>= ${realChangePercentage.toFixed(2)}%</p>
    `;

  conclusionFunc(realChangePercentage);
}

function conclusionFunc(_realPercentage) {
  conclusion.innerHTML = "";
  if (_realPercentage < 0) {
    conclusion.className = `rounded-2xl py-4 px-6 border mt-2 bg-rose-100 text-rose-700`;
    conclusion.innerHTML = `
        Inflation illusion detected — the nominal ${nominalWagePercentage.toFixed(2)}% raise looks like a gain but real purchasing power changed by ${_realPercentage.toFixed(2)}%.

    `;
  } else if (_realPercentage > 0) {
    conclusion.className = `rounded-2xl py-4 px-6 border mt-2 bg-teal-100 text-teal-700`;
    conclusion.innerHTML = `
        No illusion — real purchasing power changed by ${_realPercentage.toFixed(2)}%, which is a genuine gain.
    `;
  } else {
    conclusion.className = `rounded-2xl py-4 px-6 border mt-2 bg-gray-100 text-gray-700`;
    conclusion.innerHTML = `
        No inflation nor illusion — real purchasing power doesn't changed or wage. It's ${_realPercentage.toFixed(2)}.
    `;
  }

  headResultFunc();
}

nominalChangeFunc(oldWage, newWage);
