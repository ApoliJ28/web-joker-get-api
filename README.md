# 🤡 ApiJoker - Generador de Chistes Personalizados

**ApiJoker** es una aplicación web sencilla y divertida construida con Node.js que saluda al usuario por su nombre y le cuenta un chiste aleatorio en español utilizando la [JokeAPI](https://sv443.net/jokeapi/v2/).

![Estado del Proyecto](https://img.shields.io/badge/Estado-Terminado-success)
![Licencia](https://img.shields.io/badge/Licencia-MIT-blue)

## 🚀 Características

- **Chistes en Español:** Obtiene chistes aleatorios filtrados por idioma.
- **Manejo de Tipos:** Soporta chistes de una sola línea (`single`) y de dos partes (`twopart`).
- **Interfaz Moderna:** Diseño limpio utilizando CSS puro (Glassmorphism).
- **Backend Robusto:** Construido con Express y Axios para el consumo de API.

## 🛠️ Tecnologías Utilizadas

- **Backend:** Node.js, Express.js
- **Motor de Plantillas:** EJS (Embedded JavaScript)
- **Cliente HTTP:** Axios
- **Parsing:** Body-Parser
- **API Externa:** JokeAPI v2

## 📂 Estructura del Proyecto

```text
/ApiJoker
  ├── public/
  │    └── css/
  │         └── styles.css   # Estilos (Glassmorphism)
  ├── views/
  │    └── index.ejs         # Plantilla HTML dinámica
  ├── index.js               # Lógica del servidor (Express)
  ├── package.json           # Dependencias y configuración
  └── README.md              # Documentación

```

## 🚀 Instalación y Uso

Sigue estos pasos sencillos para probar el proyecto:

### 1. Clonar o descargar
Descarga el código y abre la terminal en la carpeta del proyecto.

### 2. Instalar las librerías
Ejecuta el siguiente comando para instalar automáticamente todas las dependencias (`express`, `ejs`, `axios`, `body-parser`):

```bash
npm install
```

### 3. Ejecutar el Servidor

```
node index.js
```