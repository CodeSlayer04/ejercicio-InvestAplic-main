import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Layout from "./components/Layout";
import Card from "./components/Card";
import Footer from "./components/Footer";
import "./App.css";

import gitImg from "./img/git.jpg"; // Imagen local
import csharpImg from "./img/Csharp.jfif";
import disenoWebImg from "./img/diseñoweb.jpg";
import javascriptImg from "./img/javascript.jpg";
import machineLearningImg from "./img/machinelearning.jpg";
import mysqlImg from "./img/mysql.jfif";
import nodeImg from "./img/node.png";
import phpImg from "./img/php.jfif";
import pythonImg from "./img/python.jfif";
import reactImg from "./img/react.jpg";
import seguridadInformaticaImg from "./img/seguridadinformatica.jpg";
import vueImg from "./img/vue.png";

function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Simulación de carga asincrónica
  useEffect(() => {
    setTimeout(() => {
      setItems([
        {
          id: 1,
          title: "Curso de React",
          description: "Aprende React desde cero.",
          img: reactImg,
        },
        {
          id: 2,
          title: "JavaScript Avanzado",
          description: "Domina funciones y objetos.",
          img: javascriptImg,
        },
        {
          id: 3,
          title: "Diseño Web",
          description: "HTML, CSS y diseño responsivo.",
          img: disenoWebImg,
        },
        {
          id: 4,
          title: "Node.js",
          description: "Backend con JavaScript.",
          img: nodeImg,
        },
        {
          id: 5,
          title: "Guía de Git desde cero",
          description: "Control de versiones profesional.",
          img: gitImg,
        }, //Imagen Local
        {
          id: 6,
          title: "Python para Principiantes",
          description: "Aprende a programar con Python.",
          img: pythonImg,
        },
        {
          id: 7,
          title: "Bases de Datos MySQL",
          description: "Crea y administra bases de datos.",
          img: mysqlImg,
        },
        {
          id: 8,
          title: "Curso de PHP Moderno",
          description: "Desarrollo backend con PHP 8.",
          img: phpImg,
        },
        {
          id: 9,
          title: "Introducción a C#",
          description: "Lenguaje de Microsoft para aplicaciones.",
          img: csharpImg,
        },
        {
          id: 10,
          title: "Machine Learning",
          description: "Inteligencia artificial con Python.",
          img: machineLearningImg,
        },
        {
          id: 11,
          title: "Curso de Vue.js",
          description: "Framework progresivo de JavaScript.",
          img: vueImg,
        },
        {
          id: 12,
          title: "Seguridad Informática",
          description: "Protege tus aplicaciones y datos.",
          img: seguridadInformaticaImg,
        },
      ]);
      setLoading(false);
    }, 1500); //Tiempo de carga
  }, []);

  return (
    <div className="app-container">
      <Navbar title="Galería de Cursos Informáticos" />
      <Layout>
        {loading ? (
          <p className="loading">Cargando...</p>
        ) : (
          items.map((item) => (
            <Card
              key={item.id}
              title={item.title}
              description={item.description}
              img={item.img}
            />
          ))
        )}
      </Layout>
      <Footer />
    </div>
  );
}

export default App;
