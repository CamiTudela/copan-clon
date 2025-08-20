import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';
import logo from '../assets/images/logoCopanVSG.svg';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen(v => !v);

  return (
    <nav className="copan-navbar" role="navigation" aria-label="Main navigation">
      <div className="copan-navbar__inner">
        <Link
          to="/"
          className="copan-navbar__brand"
          onClick={() => setOpen(false)}
        >
          <img src={logo} alt="Copan" />
        </Link>

        <button
          type="button"
          className={`copan-navbar__hamburger ${open ? 'is-active' : ''}`}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="copanNavLinks"
          onClick={toggle}
        >
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
        </button>

        <div
          id="copanNavLinks"
          className={`copan-navbar__links ${open ? 'is-open' : ''}`}
          role="menu"
        >
          <Link role="menuitem" to="/productos" className="copan-link" onClick={() => setOpen(false)}>
            Productos
          </Link>
          <Link role="menuitem" to="/backaldrin" className="copan-link copan-link--red" onClick={() => setOpen(false)}>
            Backaldrin
          </Link>
          <Link role="menuitem" to="/contacto" className="copan-link" onClick={() => setOpen(false)}>
            Contacto
          </Link>
        </div>
      </div>
    </nav>
  );
}
