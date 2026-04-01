# 🌍 Country & Weather App (Angular)

## 📌 Overview

This is a simple Angular application that allows users to:

* Search for countries
* View country details
* Check weather information for the capital city

This project demonstrates the use of Angular fundamentals, REST APIs, routing, and component-based architecture.

---

## 🚀 Features

* 🔍 Search countries by name
* 🌐 Display country list with flags and regions
* 📄 View detailed country information
* 🌦 Fetch real-time weather for capital cities
* 🔄 Routing between list and detail pages
* ⚡ Responsive and clean UI

---

## 🛠 Technologies Used

* Angular (Standalone Components)
* TypeScript
* HTML & CSS
* REST APIs

---

## 🌐 APIs Used

* Countries API: https://restcountries.com
* Weather API: https://openweathermap.org

---

## 📂 Project Structure

```
src/app/
│
├── components/
│   ├── country-list/
│   └── country-detail/
│
├── services/
│   ├── country.ts
│   └── weather.ts
│
├── app.routes.ts
├── app.config.ts
```

---

## ⚙️ Setup Instructions

1. Install dependencies:

```bash
npm install
```

2. Run the application:

```bash
ng serve
```

3. Open browser:

```
http://localhost:4200
```

---

## 🔑 Important Note

To fetch weather data, you need an API key from OpenWeather:

1. Go to: https://openweathermap.org/api
2. Sign up and generate API key
3. Add your key in:

```ts
src/app/services/weather.ts
```

```ts
private apiKey = 'YOUR_API_KEY';
```

---

## 📸 Screens

* Country List Page
* Country Detail Page with Weather

---

## 🎯 Learning Outcomes

* Angular component architecture
* Routing and navigation
* API integration using HttpClient
* Handling asynchronous data
* UI design with CSS

---

## 💡 Future Enhancements

* ⭐ Add favorites feature
* 🌙 Dark mode
* ⏳ Loading spinner
* 📱 Mobile responsiveness improvements

---

## ✅ Status

✔ Completed
✔ Fully functional
✔ Ready for submission

---

## 👨‍💻 Author

Adithya Bheema
