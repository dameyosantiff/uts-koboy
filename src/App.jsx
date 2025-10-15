import React, { Component, createRef } from "react";
import { Container, Row } from "react-bootstrap";
import { Routes, Route } from "react-router-dom";

import NavbarComponent from "./compont/NavbarC";
import FooterComponent from "./compont/FooterC";
import AboutComponent from "./compont/About";
import Menu from "./pages/Menu";
import ProductComponent from "./compont/Product";
import { API_URL } from "./utils/constant";
import axios from "axios";

import "./App.css";

export default class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      products: [],
    };
    this.aboutRef = createRef();
  }

  componentDidMount() {
    axios
      .get(API_URL + "products")
      .then((res) => {
        this.setState({ products: res.data });
      })
      .catch((error) => console.error("Error fetching products:", error));
  }

  scrollToAbout = () => {
    if (window.location.pathname === "/" && this.aboutRef.current) {
      this.aboutRef.current.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = "/";
    }
  };

  render() {
    const { products } = this.state;

    return (
      <div className="flex">
        <NavbarComponent onAboutClick={this.scrollToAbout} />

        <Container fluid className="p-0">
          <Routes>
            {/* isi */}
            <Route
              path="/"
              element={
                <>
                  <Row className="m-0" ref={this.aboutRef} id="about">
                    <AboutComponent />
                  </Row>

                </>
              }
            />

            {/* router */}
            <Route path="/menu" element={<Menu />} />
          </Routes>
        </Container>

        <FooterComponent />
      </div>
    );
  }
}
