# 🔐 LAB Secure Code

Repositorio creado como material de apoyo para la clase muestra del tema:

## Especificación de Principios de Codificación Segura

**Universidad:** Universidad Tecnológica de Tula-Tepeji
Campus Chapulhuacán

**Materia:** Desarrollo Web Integral

**Unidad III:** Integración de componentes de software para aplicaciones Web

**Autor:** Efrén Hernández Hernández

---

# Objetivo

Este laboratorio tiene como propósito demostrar, mediante ejemplos sencillos, algunos de los principios fundamentales de la codificación segura utilizados durante el desarrollo de aplicaciones Web.

Cada ejemplo representa un principio diferente y busca mostrar tanto una implementación insegura como una implementación recomendada.

---

# Estructura del proyecto

```
LAB_SECURE_CODE
│
├── 01_Validacion
├── 02_Sanitizacion
├── 03_Informacion_Sensible
├── 04_Minimos_Privilegios
├── 05_Autenticacion_Autorizacion
├── 06_Manejo_Errores
│
├── handler
├── index.html
└── serve.js
```

---

# Principios abordados

## 1. Validación

Objetivo

Validar la información proporcionada por el usuario antes de ser procesada por la aplicación.

Se muestran ejemplos de:

- Campos obligatorios
- Longitud mínima
- Tipos de datos
- Validación del lado del cliente

---

## 2. Sanitización

Objetivo

Eliminar o transformar caracteres potencialmente peligrosos antes de almacenar o procesar información.

Ejemplos:

- Eliminación de etiquetas HTML
- Prevención básica de XSS
- Limpieza de entradas de usuario

---

## 3. Información Sensible

Objetivo

Evitar que información crítica quede expuesta dentro del código fuente.

Se muestra el uso de:

- Variables de entorno (.env)
- .gitignore
- JWT_SECRET
- API Keys
- Contraseñas

---

## 4. Mínimo Privilegio

Objetivo

Diseñar los permisos mínimos necesarios para cada tipo de usuario.

Ejemplo:

Administrador

- Crear usuarios
- Eliminar usuarios
- Configurar sistema

Empleado

- Consultar información
- Crear pedidos

Cliente

- Consultar productos

Este principio pertenece al diseño de la aplicación y define los permisos que tendrá cada rol.

---

## 5. Autenticación y Autorización

Objetivo

Comprender el proceso mediante el cual un usuario inicia sesión y posteriormente se validan sus permisos.

Se explica el flujo:

```
Usuario

↓

Inicio de sesión

↓

Servidor

↓

Genera JWT

↓

Cliente almacena JWT

↓

Peticiones protegidas

↓

Servidor verifica JWT

↓

Autorización
```

También se explica la diferencia entre:

- Autenticación
- Autorización
- JWT
- Header
- Payload
- Signature
- JWT_SECRET

---

## 6. Manejo de Errores

Objetivo

Mostrar mensajes adecuados al usuario sin revelar información sensible del sistema.

Ejemplo inseguro

```
Error:
src/controllers/auth.js
line 42
```

Ejemplo seguro

```
Ha ocurrido un error.
Inténtelo nuevamente.
```

Mientras el desarrollador puede consultar el error completo mediante los registros del sistema.

---

# Tecnologías utilizadas

- HTML5
- TailwindCSS
- JavaScript
- Node.js

---

# Ejecución


```bash
node serve.js
```

Abrir

```
http://localhost:3000
```

---

# Notas

Los ejemplos incluidos en este laboratorio tienen un propósito exclusivamente didáctico.

Algunos procesos, como la generación de JWT, han sido simplificados para facilitar la comprensión del flujo de autenticación y autorización.

En aplicaciones reales se recomienda utilizar bibliotecas especializadas, como:

- jsonwebtoken
- bcrypt
- helmet
- express-validator

---

# Conclusión

La seguridad debe estar presente durante todo el ciclo de desarrollo de software.

Aplicar principios de codificación segura desde las primeras etapas permite desarrollar aplicaciones más confiables, reducir vulnerabilidades y proteger la información de los usuarios.