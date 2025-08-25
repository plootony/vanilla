export default [
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
      globals: {
        // Браузерные глобальные переменные
        window: "readonly",
        document: "readonly",
        console: "readonly",
        location: "readonly",
        navigator: "readonly",
        fetch: "readonly",
        localStorage: "readonly",
        sessionStorage: "readonly"
      }
    },
    rules: {
      // Основные правила для обнаружения проблем
      "no-unused-vars": "warn",
      "no-undef": "error",
      "no-unreachable": "warn",
      "no-empty": "warn",
      "no-console": "off", // Разрешаем console.log в режиме разработки
      "no-debugger": "warn",
      
      // Правила стиля кода
      "semi": ["warn", "always"],
      "quotes": ["warn", "single"],
      "indent": ["warn", 4],
      "no-trailing-spaces": "warn",
      "eol-last": "warn",
      
      // Правила для современного JS
      "prefer-const": "warn",
      "no-var": "warn",
      "arrow-spacing": "warn",
    }
  }
];
