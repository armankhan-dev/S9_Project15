# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is currently not compatible with SWC. See [this issue](https://github.com/vitejs/vite-plugin-react/issues/428) for tracking the progress.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

---

## Weather API Setup

The project now includes a **WeatherReport** component that fetches real data from the OpenWeatherMap API. To get it working:

1. Create an account at [OpenWeatherMap](https://openweathermap.org/) and obtain an API key.
2. Add a `.env` file in the **project root** (the same directory as `package.json`, not inside `src`) with the following line:

   ```env
   VITE_WEATHER_API_KEY=your_api_key_here
   ```

   - The key must start with `VITE_` for Vite to expose it to the frontend.
   - Never commit the `.env` file to source control.
3. **Stop and restart** the development server (`npm run dev` or `npm run build`) after modifying `.env`. Vite only reads environment variables at startup.

During development the component reads `import.meta.env.VITE_WEATHER_API_KEY`. To assist debugging the component logs `import.meta.env` to the console when it first mounts. If the key is missing or invalid the search will show an error message such as "API key missing – add VITE_WEATHER_API_KEY to .env" or "Invalid API key". If you see "Location not found" make sure your query is spelled correctly and that the API key is valid.

> **Tip:** There’s also a **Random Weather** button on the dashboard weather panel which generates dummy values, so you can experiment with the UI without needing an API key.

Search terms can be city names, ZIP codes, or coordinates (e.g. `London`, `10001`, `34,-118`).

### Separate Forecast Page

A dedicated **Forecast** page is available via the navigation bar (🌦️ Forecast). It displays the same example dashboard image used beneath the weather panel; this allows you to view the larger layout on its own. Put your own screenshot in the project root or `public` folder as `weather-dashboard.png` so it renders correctly on both the dashboard panel and the forecast page.

#### Page animations

If no static image is present (or even when one is), the Forecast page will show a background animation that matches the current weather condition: raindrops for rain, drifting flakes for snow, and slowly moving clouds for cloudy conditions. The animation covers the whole container and is triggered automatically when data is set (including when you click **Random Weather**).
