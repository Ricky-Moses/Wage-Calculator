# Wage Illusion Calculator

## Overview

The **Wage Illusion Calculator** helps users understand the difference between:

* **Nominal wage increase** → salary increase shown on paper
* **Real wage increase** → actual purchasing power after inflation

Even when salary increases, inflation can reduce the value of money. This project demonstrates that concept step-by-step using JavaScript calculations and dynamic UI updates.

---

# What is Wage Illusion?

Wage illusion happens when:

* Your salary increases
* But inflation rises too
* So your actual buying power does not improve much

Example:

| Year   | Salary  |
| ------ | ------- |
| Year 1 | ₹33,000 |
| Year 2 | ₹35,000 |

At first glance, it looks like a gain.

But if inflation is 4%, the purchasing power of ₹35,000 becomes lower in real terms.

This calculator helps users visualize that effect.

---

# Features

## Input Fields

Users can enter:

1. Nominal wage — Year 1
2. Nominal wage — Year 2
3. Inflation rate

---

## Dynamic Calculations

The app automatically calculates:

* Nominal wage rise (%)
* Real wage value
* Real wage change (%)
* Inflation effect

---

## Step-by-Step Explanation

The application explains every formula used:

1. Nominal wage change
2. Inflation adjustment
3. Real wage change
4. Final conclusion

---

## Visual Feedback

### Positive Result

Green UI indicates:

* Real purchasing power increased

### Negative Result

Red UI indicates:

* Inflation illusion detected
* Real purchasing power decreased

---

# Technologies Used

| Technology       | Purpose                |
| ---------------- | ---------------------- |
| HTML5            | Structure              |
| Tailwind CSS     | Styling                |
| JavaScript       | Logic and calculations |
| DOM Manipulation | Dynamic updates        |

---

# Project Structure

```txt
project/
│
├── index.html
├── main.js
├── Img/
│   └── budget.png
└── README.md
```

#
