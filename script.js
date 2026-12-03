
const forms = {
  bmi: {
    title: "BMI Calculator",
    description: "Calculate your Body Mass Index.",
    fields: [
      ["weight", "Weight (kg)", "70"],
      ["height", "Height (cm)", "170"]
    ],
    calculate: v => {
      const bmi = v.weight / ((v.height / 100) ** 2);
      if (bmi <= 0 || !Number.isFinite(bmi)) throw Error("Enter valid weight and height.");
      const category = bmi < 18.5 ? "Underweight" :
        bmi < 25 ? "Normal weight" :
        bmi < 30 ? "Overweight" : "Obesity";
      return `Your BMI: ${bmi.toFixed(1)} — ${category}`;
    }
  },
  emi: {
    title: "EMI Calculator",
    description: "Calculate your monthly loan payment.",
    fields: [
      ["principal", "Loan amount (₹)", "1000000"],
      ["rate", "Annual interest rate (%)", "9"],
      ["years", "Loan period (years)", "5"]
    ],
    calculate: v => {
      const n = v.years * 12;
      if (v.principal <= 0 || v.years <= 0 || v.rate < 0) throw Error("Enter valid loan details.");
      const r = v.rate / 1200;
      const emi = r === 0 ? v.principal / n :
        v.principal * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
      return `Monthly EMI: ${money(emi)}<br>Total payment: ${money(emi*n)}<br>Total interest: ${money(emi*n-v.principal)}`;
    }
  },
  sip: {
    title: "SIP Calculator",
    description: "Estimate the future value of monthly investments.",
    fields: [
      ["monthly", "Monthly investment (₹)", "5000"],
      ["rate", "Expected annual return (%)", "12"],
      ["years", "Investment period (years)", "10"]
    ],
    calculate: v => {
      if (v.monthly <= 0 || v.rate < 0 || v.years <= 0) throw Error("Enter valid investment details.");
      const n = v.years * 12;
      const r = v.rate / 1200;
      const total = v.monthly * n;
      const value = r === 0 ? total :
        v.monthly * ((Math.pow(1+r,n)-1)/r) * (1+r);
      return `Estimated value: ${money(value)}<br>Invested amount: ${money(total)}<br>Estimated gain: ${money(value-total)}<br><small>Illustrative estimate, not a guaranteed return.</small>`;
    }
  },
  percentage: {
    title: "Percentage Calculator",
    description: "Find what percentage one number is of another.",
    fields: [
      ["obtained", "Obtained marks or value", "450"],
      ["total", "Total marks or value", "500"]
    ],
    calculate: v => {
      if (v.total <= 0) throw Error("Total must be greater than zero.");
      return `Percentage: ${(v.obtained/v.total*100).toFixed(2)}%`;
    }
  },
  age: {
    title: "Age Calculator",
    description: "Calculate your age from your date of birth.",
    fields: [
      ["dob", "Date of birth", "2000-01-01", "date"]
    ],
    calculate: v => {
      const dob = new Date(v.dob + "T00:00:00");
      const now = new Date();
      if (!v.dob || isNaN(dob) || dob > now) throw Error("Enter a valid date of birth.");
      let years = now.getFullYear() - dob.getFullYear();
      let months = now.getMonth() - dob.getMonth();
      let days = now.getDate() - dob.getDate();
      if (days < 0) {
        months--;
        days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
      }
      if (months < 0) { years--; months += 12; }
      return `Your age: ${years} years, ${months} months and ${days} days.`;
    }
  },
  gst: {
    title: "GST Calculator",
    description: "Calculate GST amount and total price.",
    fields: [
      ["amount", "Base amount (₹)", "1000"],
      ["rate", "GST rate (%)", "18"]
    ],
    calculate: v => {
      if (v.amount < 0 || v.rate < 0) throw Error("Enter valid amounts.");
      const gst = v.amount * v.rate / 100;
      return `GST amount: ${money(gst)}<br>Total amount: ${money(v.amount+gst)}`;
    }
  },
  discount: {
    title: "Discount Calculator",
    description: "Find the final price after a discount.",
    fields: [
      ["price", "Original price (₹)", "2000"],
      ["discount", "Discount (%)", "20"]
    ],
    calculate: v => {
      if (v.price < 0 || v.discount < 0 || v.discount > 100) throw Error("Discount must be between 0 and 100.");
      const saved = v.price * v.discount / 100;
      return `You save: ${money(saved)}<br>Final price: ${money(v.price-saved)}`;
    }
  },
  compound: {
    title: "Compound Interest Calculator",
    description: "Estimate compound growth on a lump sum.",
    fields: [
      ["principal", "Initial amount (₹)", "10000"],
      ["rate", "Annual interest rate (%)", "8"],
      ["years", "Time (years)", "5"],
      ["frequency", "Compounding per year", "4"]
    ],
    calculate: v => {
      if (v.principal < 0 || v.rate < 0 || v.years <= 0 || v.frequency <= 0) throw Error("Enter valid values.");
      const value = v.principal * Math.pow(1+v.rate/(100*v.frequency),v.frequency*v.years);
      return `Final amount: ${money(value)}<br>Compound interest: ${money(value-v.principal)}`;
    }
  }
};

const translations = {
  ta: {
    "BMI Calculator": "BMI கால்குலேட்டர்",
    "EMI Calculator": "EMI கால்குலேட்டர்",
    "SIP Calculator": "SIP கால்குலேட்டர்",
    "Percentage Calculator": "சதவீத கால்குலேட்டர்",
    "Age Calculator": "வயது கால்குலேட்டர்",
    "GST Calculator": "GST கால்குலேட்டர்",
    "Discount Calculator": "தள்ளுபடி கால்குலேட்டர்",
    "Compound Interest Calculator": "கூட்டு வட்டி கால்குலேட்டர்",
    "Weight (kg)": "எடை (கிலோ)",
    "Height (cm)": "உயரம் (செ.மீ.)",
    "Loan amount (₹)": "கடன் தொகை (₹)",
    "Annual interest rate (%)": "ஆண்டு வட்டி (%)",
    "Loan period (years)": "கடன் காலம் (ஆண்டுகள்)",
    "Monthly investment (₹)": "மாத முதலீடு (₹)",
    "Expected annual return (%)": "எதிர்பார்க்கப்படும் ஆண்டு வருமானம் (%)",
    "Investment period (years)": "முதலீட்டு காலம் (ஆண்டுகள்)",
    "Obtained marks or value": "பெற்ற மதிப்பெண்கள் அல்லது மதிப்பு",
    "Total marks or value": "மொத்த மதிப்பெண்கள் அல்லது மதிப்பு",
    "Date of birth": "பிறந்த தேதி",
    "Base amount (₹)": "அடிப்படை தொகை (₹)",
    "GST rate (%)": "GST விகிதம் (%)",
    "Original price (₹)": "அசல் விலை (₹)",
    "Discount (%)": "தள்ளுபடி (%)",
    "Initial amount (₹)": "ஆரம்ப தொகை (₹)",
    "Time (years)": "காலம் (ஆண்டுகள்)",
    "Compounding per year": "ஆண்டுக்கு வட்டி கணக்கிடும் முறை",
    "Calculate": "கணக்கிடு",
    "Search calculators...": "கால்குலேட்டர்களை தேடுங்கள்...",
    "Enter valid values.": "சரியான மதிப்புகளை உள்ளிடவும்."
  }
};

let selected = "bmi";
let language = "en";

const formContainer = document.getElementById("calculatorForm");
const result = document.getElementById("result");

function money(n) {
  return "₹" + n.toLocaleString("en-IN", {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2
  });
}

function translate(value) {
  return language === "ta" ? (translations.ta[value] || value) : value;
}

function renderCalculator(key) {
  selected = key;
  const item = forms[key];
  document.getElementById("toolTitle").textContent = translate(item.title);
  document.getElementById("toolDescription").textContent =
    language === "ta" ? "உங்கள் விவரங்களை உள்ளிட்டு கணக்கிடுங்கள்." : item.description;

  formContainer.replaceChildren();
  result.textContent = "";

  item.fields.forEach(([id, label, value, type]) => {
    const wrap = document.createElement("div");
    wrap.className = "field";

    const caption = document.createElement("label");
    caption.htmlFor = id;
    caption.textContent = translate(label);

    const input = document.createElement("input");
    input.id = id;
    input.type = type || "number";
    input.value = value;
    if (input.type === "number") {
      input.min = "0";
      input.step = "any";
    }
    wrap.append(caption, input);
    formContainer.append(wrap);
  });

  document.getElementById("calculateBtn").textContent =
    language === "ta" ? "கணக்கிடு" : "Calculate";

  document.querySelectorAll(".calc-card").forEach(button => {
    button.classList.toggle("active", button.dataset.calc === key);
  });
}

document.querySelectorAll(".calc-card").forEach(button => {
  button.addEventListener("click", () => {
    renderCalculator(button.dataset.calc);
    document.querySelector(".tool-section").scrollIntoView({behavior:"smooth"});
  });
});

document.getElementById("calculateBtn").addEventListener("click", () => {
  const values = {};
  forms[selected].fields.forEach(([id,, ,type]) => {
    const input = document.getElementById(id);
    values[id] = type === "date" ? input.value : Number(input.value);
  });

  try {
    const output = forms[selected].calculate(values);
    result.innerHTML = output;
  } catch (error) {
    result.textContent = error.message || "Please check your input.";
  }
});

document.getElementById("languageBtn").addEventListener("click", () => {
  language = language === "en" ? "ta" : "en";
  document.documentElement.lang = language;
  document.querySelectorAll("[data-en][data-ta]").forEach(element => {
    element.textContent = element.dataset[language];
  });
  document.getElementById("languageBtn").textContent =
    language === "en" ? "தமிழ்" : "English";
  document.getElementById("search").placeholder =
    translate("Search calculators...");
  renderCalculator(selected);
});

document.getElementById("search").addEventListener("input", event => {
  const query = event.target.value.toLowerCase();
  document.querySelectorAll(".calc-card").forEach(card => {
    card.hidden = !card.textContent.toLowerCase().includes(query);
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

renderCalculator("bmi");
