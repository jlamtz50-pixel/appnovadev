import Head from 'next/head'
import { useState, useEffect, useRef } from 'react'

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');

  :root {
    --ink:   #080807;
    --ink2:  #0e0d0c;
    --ink3:  #141311;
    --ink4:  #1c1a18;
    --wire:  #2a2825;
    --wire2: #363330;
    --dim:   #5a5550;
    --muted: #8a837a;
    --soft:  #c5bfb8;
    --light: #f0ece5;
    --white: #faf8f5;
    --fire:  #e85d26;
    --ember: #ff8c5a;
    --r:     6px;
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; font-size: 16px; }
  body {
    font-family: 'Poppins', sans-serif;
    background: var(--ink);
    color: var(--light);
    line-height: 1.6;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
  }
  a { color: inherit; text-decoration: none; }
  ul, ol { list-style: none; }
  button { cursor: pointer; border: none; background: none; font-family: inherit; }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: var(--ink); }
  ::-webkit-scrollbar-thumb { background: var(--wire2); border-radius: 2px; }

  /* NOISE */
  body::after {
    content: '';
    position: fixed; inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");
    opacity: .025;
    pointer-events: none;
    z-index: 9999;
  }

  /* NAV */
  .nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 3rem; height: 64px;
    background: rgba(8,8,7,.88);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid var(--wire);
  }
  .nav-logo {
    font-family: 'Poppins', sans-serif;
    font-weight: 800; font-size: 1.1rem;
    letter-spacing: -.02em;
  }
  .nav-logo span { color: var(--fire); }
  .nav-links { display: flex; align-items: center; gap: 2.5rem; }
  .nav-links a {
    font-size: .72rem; font-weight: 600;
    letter-spacing: .06em; text-transform: uppercase;
    color: var(--muted); transition: color .2s;
  }
  .nav-links a:hover { color: var(--light); }
  .nav-cta {
    font-size: .7rem; font-weight: 700;
    letter-spacing: .08em; text-transform: uppercase;
    color: var(--white); background: var(--fire);
    padding: .5rem 1.2rem; border-radius: 3px;
    transition: all .2s;
  }
  .nav-cta:hover { background: var(--ember); }
  .nav-burger {
    display: none; flex-direction: column; gap: 5px;
    padding: 6px; background: none; border: none; cursor: pointer;
  }
  .nav-burger span {
    display: block; width: 22px; height: 2px;
    background: var(--muted); border-radius: 1px; transition: all .25s;
  }
  .nav-open .nav-links {
    display: flex; flex-direction: column;
    position: fixed; top: 64px; left: 0; right: 0;
    background: rgba(8,8,7,.97);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid var(--wire);
    padding: 2rem; gap: 1.5rem; z-index: 99;
  }
  .nav-open .burger-s1 { transform: rotate(45deg) translate(5px,5px); }
  .nav-open .burger-s2 { opacity: 0; }
  .nav-open .burger-s3 { transform: rotate(-45deg) translate(5px,-5px); }

  /* HERO */
  .hero {
    min-height: 100vh;
    display: grid; grid-template-columns: 1fr 1fr;
    padding-top: 64px;
    position: relative; overflow: hidden;
  }
  .hero-bg {
    position: absolute; inset: 0; pointer-events: none;
  }
  .hero-bg::before {
    content: ''; position: absolute;
    top: -15%; right: -5%;
    width: 700px; height: 700px;
    background: radial-gradient(circle, rgba(232,93,38,.09) 0%, transparent 60%);
  }
  .hero-bg::after {
    content: ''; position: absolute;
    bottom: -20%; left: 30%;
    width: 500px; height: 500px;
    background: radial-gradient(circle, rgba(232,93,38,.04) 0%, transparent 60%);
  }
  .hero-grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,.022) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,.022) 1px, transparent 1px);
    background-size: 72px 72px;
    mask-image: radial-gradient(ellipse 80% 60% at 60% 40%, black, transparent);
  }
  .hero-left {
    display: flex; flex-direction: column; justify-content: center;
    padding: 5rem 4rem; position: relative; z-index: 1;
  }
  .hero-pill {
    display: inline-flex; align-items: center; gap: .6rem;
    background: rgba(232,93,38,.08);
    border: 1px solid rgba(232,93,38,.2);
    border-radius: 100px; padding: .35rem 1rem;
    width: fit-content; margin-bottom: 2.2rem;
  }
  .hero-pill-dot {
    width: 6px; height: 6px; border-radius: 50%;
    background: var(--fire);
    animation: blink 2.4s ease-in-out infinite;
  }
  .hero-pill span {
    font-family: 'JetBrains Mono', monospace;
    font-size: .62rem; font-weight: 500;
    letter-spacing: .1em; text-transform: uppercase;
    color: var(--ember);
  }
  @keyframes blink { 0%,100%{opacity:1;} 50%{opacity:.2;} }

  .hero-h1 {
    font-family: 'Poppins', sans-serif;
    font-weight: 800;
    font-size: clamp(2.6rem, 4.2vw, 4.2rem);
    line-height: 1.05; letter-spacing: -.03em;
    color: var(--white); margin-bottom: 1.6rem;
  }
  .hero-h1 em { font-style: normal; color: var(--fire); }
  .hero-desc {
    font-size: .95rem; font-weight: 300;
    color: var(--muted); max-width: 400px;
    line-height: 1.9; margin-bottom: 2.8rem;
  }
  .hero-actions { display: flex; gap: 1rem; align-items: center; flex-wrap: wrap; }
  .btn-primary {
    font-family: 'Poppins', sans-serif;
    font-size: .72rem; font-weight: 700;
    letter-spacing: .07em; text-transform: uppercase;
    color: var(--white); background: var(--fire);
    padding: .8rem 1.8rem; border-radius: 3px;
    display: inline-flex; align-items: center; gap: .6rem;
    transition: all .22s;
  }
  .btn-primary:hover { background: var(--ember); transform: translateY(-1px); }
  .btn-ghost {
    font-size: .82rem; font-weight: 400;
    color: var(--dim);
    display: inline-flex; align-items: center; gap: .5rem;
    transition: color .2s;
  }
  .btn-ghost:hover { color: var(--light); }
  .btn-ghost::after { content: '→'; transition: transform .2s; }
  .btn-ghost:hover::after { transform: translateX(3px); }

  .hero-right {
    display: flex; flex-direction: column; justify-content: center;
    padding: 5rem 4rem; position: relative; z-index: 1;
    border-left: 1px solid var(--wire);
  }
  .hero-stats {
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 1px; background: var(--wire);
    border: 1px solid var(--wire);
    border-radius: var(--r); overflow: hidden;
    margin-bottom: 2rem;
  }
  .stat {
    background: var(--ink2); padding: 2rem 1.8rem;
    transition: background .2s;
  }
  .stat:hover { background: var(--ink3); }
  .stat-n {
    font-family: 'Poppins', sans-serif;
    font-size: 2.8rem; font-weight: 800;
    letter-spacing: -.04em; color: var(--white);
    line-height: 1; margin-bottom: .4rem;
  }
  .stat-n sub { color: var(--fire); font-size: 1.8rem; vertical-align: baseline; }
  .stat-l { font-size: .68rem; font-weight: 400; color: var(--dim); text-transform: uppercase; letter-spacing: .1em; }
  .hero-tag {
    font-family: 'JetBrains Mono', monospace;
    font-size: .62rem; color: var(--wire2);
    padding-top: 1.2rem; border-top: 1px solid var(--wire);
    letter-spacing: .05em;
  }
  .hero-tag span { color: var(--dim); }

  /* SECTION */
  .container { max-width: 1200px; margin: 0 auto; padding: 0 4rem; }
  .sec-tag {
    font-family: 'JetBrains Mono', monospace;
    font-size: .62rem; font-weight: 500;
    letter-spacing: .15em; text-transform: uppercase;
    color: var(--fire);
    display: flex; align-items: center; gap: .8rem;
    margin-bottom: 1.2rem;
  }
  .sec-tag::before {
    content: ''; display: block; width: 2rem; height: 1.5px;
    background: var(--fire); border-radius: 1px;
  }
  .sec-h {
    font-family: 'Poppins', sans-serif;
    font-size: clamp(1.8rem, 3vw, 2.8rem);
    font-weight: 800; line-height: 1.1;
    letter-spacing: -.03em; color: var(--white);
    margin-bottom: 1rem;
  }
  .sec-h em { font-style: normal; color: var(--fire); }
  .sec-sub {
    font-size: .9rem; font-weight: 300;
    color: var(--muted); max-width: 500px; line-height: 1.85;
  }

  /* SOLUCIONES */
  .sec-sols {
    padding: 7rem 0;
    background: var(--ink2);
    border-top: 1px solid var(--wire);
    border-bottom: 1px solid var(--wire);
    position: relative; overflow: hidden;
  }
  .sec-sols::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px;
    background: linear-gradient(90deg, transparent, var(--fire), transparent);
    opacity: .3;
  }
  .sol-header { text-align: center; margin-bottom: 4rem; }
  .sol-header .sec-tag { justify-content: center; }
  .sol-header .sec-tag::before { display: none; }
  .sol-grid {
    display: grid; grid-template-columns: repeat(3,1fr);
    gap: 1px; background: var(--wire);
    border: 1px solid var(--wire);
    border-radius: 10px; overflow: hidden;
  }
  .sol-card {
    background: var(--ink2); padding: 2.8rem;
    display: flex; flex-direction: column;
    transition: background .25s;
    position: relative; overflow: hidden;
  }
  .sol-card::after {
    content: ''; position: absolute; bottom: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, var(--fire), var(--ember));
    transform: scaleX(0); transform-origin: left;
    transition: transform .3s ease;
  }
  .sol-card:hover { background: var(--ink3); }
  .sol-card:hover::after { transform: scaleX(1); }
  .sol-icon {
    width: 3rem; height: 3rem;
    background: rgba(232,93,38,.08);
    border: 1px solid rgba(232,93,38,.15);
    border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    margin-bottom: 2rem; transition: all .25s;
  }
  .sol-card:hover .sol-icon { background: rgba(232,93,38,.14); border-color: rgba(232,93,38,.3); }
  .sol-icon svg { width: 1.3rem; height: 1.3rem; }
  .sol-num {
    font-family: 'JetBrains Mono', monospace;
    font-size: .58rem; letter-spacing: .12em;
    color: var(--wire2); text-transform: uppercase; margin-bottom: .6rem;
  }
  .sol-name {
    font-family: 'Poppins', sans-serif;
    font-size: 1.2rem; font-weight: 700;
    color: var(--white); margin-bottom: .8rem; letter-spacing: -.01em;
  }
  .sol-desc {
    font-size: .85rem; font-weight: 300;
    color: var(--muted); line-height: 1.85; flex: 1; margin-bottom: 2rem;
  }
  .sol-link {
    font-family: 'JetBrains Mono', monospace;
    font-size: .62rem; font-weight: 500;
    letter-spacing: .1em; text-transform: uppercase;
    color: var(--fire);
    display: inline-flex; align-items: center; gap: .6rem;
    transition: gap .2s;
  }
  .sol-link:hover { gap: 1rem; }
  .sol-link::after { content: '→'; }

  /* PRODUCT SECTIONS */
  .prod-section { padding: 7rem 0; border-bottom: 1px solid var(--wire); position: relative; }
  .prod-section:nth-of-type(even) { background: var(--ink2); }
  .prod-grid {
    display: grid; grid-template-columns: 1fr 1fr;
    align-items: center; gap: 6rem;
  }
  .prod-grid.rev { direction: rtl; }
  .prod-grid.rev > * { direction: ltr; }
  .prod-features { margin: 2rem 0 2.5rem; }
  .prod-feature {
    display: flex; align-items: flex-start; gap: 1rem;
    padding: .85rem 0; border-bottom: 1px solid var(--wire);
  }
  .prod-feature:last-child { border-bottom: none; }
  .feat-check {
    width: 20px; height: 20px;
    background: rgba(232,93,38,.1);
    border: 1px solid rgba(232,93,38,.2);
    border-radius: 4px;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0; margin-top: .1rem;
  }
  .feat-check svg { width: 11px; height: 11px; }
  .prod-feature span { font-size: .88rem; font-weight: 300; color: var(--soft); line-height: 1.6; }
  .prod-visual { position: relative; }
  .prod-visual::before {
    content: ''; position: absolute;
    top: 50%; left: 50%; transform: translate(-50%,-50%);
    width: 340px; height: 340px;
    background: radial-gradient(circle, rgba(232,93,38,.1) 0%, transparent 65%);
    pointer-events: none;
  }

  /* QR VISUAL */
  .qr-visual {
    background: var(--ink3);
    border: 1px solid var(--wire);
    border-radius: 12px; padding: 2.5rem;
    text-align: center; position: relative; z-index: 1;
  }
  .qr-label {
    font-family: 'JetBrains Mono', monospace;
    font-size: .6rem; letter-spacing: .15em; text-transform: uppercase;
    color: var(--wire2); margin-bottom: 1.5rem;
  }
  .qr-grid {
    display: inline-grid;
    grid-template-columns: repeat(11,14px);
    grid-template-rows: repeat(11,14px);
    gap: 2px; padding: 1.2rem;
    background: var(--ink4); border-radius: 8px; margin-bottom: 1.5rem;
  }
  .qr-cell { width: 14px; height: 14px; border-radius: 1px; }
  .qr-cell.on { background: var(--fire); }
  .qr-expire {
    font-family: 'JetBrains Mono', monospace;
    font-size: .68rem; color: var(--dim);
  }
  .qr-expire strong { color: var(--ember); }
  .qr-status {
    display: inline-flex; align-items: center; gap: .5rem;
    margin-top: 1.2rem;
    font-family: 'JetBrains Mono', monospace;
    font-size: .62rem; color: var(--dim);
  }
  .qr-status-dot {
    width: 7px; height: 7px; border-radius: 50%;
    background: #52b788; animation: blink 2s infinite;
  }

  /* POS MOCK */
  .pos-mock {
    background: var(--ink3);
    border: 1px solid var(--wire);
    border-radius: 10px; overflow: hidden;
    box-shadow: 0 32px 80px rgba(0,0,0,.6);
    position: relative; z-index: 1;
  }
  .pos-topbar {
    background: var(--ink4); padding: .75rem 1.2rem;
    display: flex; align-items: center; gap: .5rem;
    border-bottom: 1px solid var(--wire);
  }
  .pos-dot { width: 7px; height: 7px; border-radius: 50%; }
  .pos-title { font-family: 'JetBrains Mono', monospace; font-size: .56rem; color: var(--dim); margin-left: .5rem; }
  .pos-body { padding: 1.2rem; }
  .pos-sec-label {
    font-family: 'JetBrains Mono', monospace;
    font-size: .52rem; letter-spacing: .12em; text-transform: uppercase;
    color: var(--wire2); margin-bottom: .7rem;
  }
  .pos-tables { display: grid; grid-template-columns: repeat(3,1fr); gap: .4rem; margin-bottom: 1.2rem; }
  .pos-table {
    aspect-ratio: 1.2; border: 1px solid var(--wire);
    border-radius: 5px; display: flex; align-items: center; justify-content: center;
    font-family: 'JetBrains Mono', monospace; font-size: .52rem; color: var(--dim); font-weight: 500;
  }
  .pos-table.active { border-color: rgba(232,93,38,.4); background: rgba(232,93,38,.07); color: var(--ember); }
  .pos-row {
    display: flex; justify-content: space-between;
    padding: .4rem 0; border-bottom: 1px solid var(--wire);
    font-size: .68rem; color: var(--muted); font-weight: 300;
  }
  .pos-row.total { color: var(--ember); font-weight: 600; border: none; margin-top: .4rem; font-size: .72rem; }
  .pos-btns { display: flex; gap: .4rem; margin-top: .9rem; }
  .pos-btn {
    flex: 1; padding: .5rem; border-radius: 4px;
    font-family: 'JetBrains Mono', monospace;
    font-size: .56rem; letter-spacing: .06em; text-transform: uppercase;
    font-weight: 500; text-align: center;
  }
  .pos-btn.main { background: rgba(232,93,38,.15); border: 1px solid rgba(232,93,38,.3); color: var(--ember); }
  .pos-btn.sec { border: 1px solid var(--wire); color: var(--wire2); }

  /* COTIZACIÓN */
  .sec-quote { padding: 7rem 0; background: var(--ink); border-bottom: 1px solid var(--wire); }
  .quote-grid { display: grid; grid-template-columns: 1fr 1.1fr; gap: 5rem; align-items: start; }
  .quote-benefits { display: flex; flex-direction: column; gap: 1rem; margin-top: 2.5rem; }
  .benefit {
    display: flex; align-items: flex-start; gap: 1rem;
    padding: 1.2rem 1.4rem; border: 1px solid var(--wire);
    border-radius: var(--r); transition: border-color .2s;
  }
  .benefit:hover { border-color: var(--wire2); }
  .benefit-ico {
    width: 2.2rem; height: 2.2rem;
    background: rgba(232,93,38,.07); border-radius: 6px;
    display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  }
  .benefit-ico svg { width: 1rem; height: 1rem; }
  .benefit-title { font-family: 'Poppins', sans-serif; font-size: .8rem; font-weight: 700; color: var(--white); margin-bottom: .25rem; }
  .benefit-desc { font-size: .78rem; font-weight: 300; color: var(--muted); line-height: 1.65; }
  .form-wrap {
    background: var(--ink2); border: 1px solid var(--wire);
    border-radius: 10px; padding: 2.5rem;
  }
  .form-heading { font-family: 'Poppins', sans-serif; font-size: 1.05rem; font-weight: 700; color: var(--white); margin-bottom: .4rem; }
  .form-sub { font-size: .8rem; font-weight: 300; color: var(--muted); margin-bottom: 2rem; }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem; }
  .field { margin-bottom: 1rem; }
  .field label {
    display: block;
    font-family: 'JetBrains Mono', monospace;
    font-size: .58rem; letter-spacing: .1em; text-transform: uppercase;
    color: var(--dim); margin-bottom: .5rem;
  }
  .field input, .field select, .field textarea {
    width: 100%;
    font-family: 'Poppins', sans-serif;
    font-size: .85rem; font-weight: 300;
    background: var(--ink3); border: 1px solid var(--wire);
    border-radius: 4px; padding: .75rem 1rem;
    color: var(--light); outline: none; transition: border-color .2s;
  }
  .field input::placeholder, .field textarea::placeholder { color: var(--dim); }
  .field input:focus, .field select:focus, .field textarea:focus { border-color: var(--fire); }
  .field select { appearance: none; }
  .field textarea { resize: vertical; }
  .form-submit {
    width: 100%;
    font-family: 'Poppins', sans-serif;
    font-size: .72rem; font-weight: 700;
    letter-spacing: .07em; text-transform: uppercase;
    color: var(--white); background: var(--fire);
    border-radius: 3px; padding: .9rem; margin-top: .5rem;
    transition: all .22s; border: none; cursor: pointer;
    display: flex; align-items: center; justify-content: center; gap: .6rem;
  }
  .form-submit:hover:not(:disabled) { background: var(--ember); }
  .form-submit:disabled { opacity: .5; cursor: not-allowed; }
  .form-msg {
    font-size: .8rem; font-weight: 400;
    padding: .85rem 1rem; border-radius: 4px;
    margin-top: .8rem; text-align: center;
  }
  .form-msg.ok { background: rgba(82,183,136,.1); border: 1px solid rgba(82,183,136,.2); color: #52b788; }
  .form-msg.err { background: rgba(232,93,38,.1); border: 1px solid rgba(232,93,38,.2); color: var(--ember); }

  /* CONTACT */
  .sec-contact {
    padding: 7rem 0; background: var(--ink2);
    border-bottom: 1px solid var(--wire);
    position: relative; overflow: hidden;
  }
  .sec-contact::before {
    content: ''; position: absolute;
    top: -20%; right: -10%; width: 600px; height: 600px;
    background: radial-gradient(circle, rgba(232,93,38,.06) 0%, transparent 60%);
    pointer-events: none;
  }
  .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6rem; align-items: center; }
  .contact-items { display: flex; flex-direction: column; gap: .8rem; margin-top: 2.5rem; }
  .contact-item {
    display: flex; align-items: center; gap: 1.2rem;
    padding: 1.3rem 1.5rem; border: 1px solid var(--wire);
    border-radius: var(--r); transition: all .22s;
  }
  .contact-item:hover { border-color: var(--fire); background: rgba(232,93,38,.04); }
  .contact-ico {
    width: 2.4rem; height: 2.4rem;
    background: rgba(232,93,38,.08); border: 1px solid rgba(232,93,38,.15);
    border-radius: 7px; display: flex; align-items: center; justify-content: center;
    flex-shrink: 0; transition: all .22s;
  }
  .contact-item:hover .contact-ico { background: rgba(232,93,38,.15); }
  .contact-ico svg { width: 1.1rem; height: 1.1rem; }
  .contact-label {
    font-family: 'JetBrains Mono', monospace;
    font-size: .6rem; letter-spacing: .1em; text-transform: uppercase;
    color: var(--dim); margin-bottom: .2rem;
  }
  .contact-val { font-size: .9rem; font-weight: 400; color: var(--light); }
  .contact-deco {
    font-family: 'Poppins', sans-serif;
    font-size: clamp(4rem, 8vw, 8rem);
    font-weight: 800; line-height: 1;
    letter-spacing: -.04em; color: transparent;
    -webkit-text-stroke: 1px var(--wire);
    user-select: none; margin-bottom: 1.5rem;
  }

  /* FOOTER */
  footer {
    background: var(--ink); border-top: 1px solid var(--wire);
    padding: 2rem 4rem;
    display: flex; align-items: center; justify-content: space-between;
    gap: 2rem; flex-wrap: wrap;
  }
  .footer-logo { font-family: 'Poppins', sans-serif; font-size: .95rem; font-weight: 800; color: var(--muted); }
  .footer-logo span { color: var(--fire); }
  .footer-links { display: flex; gap: 2rem; flex-wrap: wrap; }
  .footer-links a {
    font-size: .68rem; letter-spacing: .04em; text-transform: uppercase;
    color: var(--wire2); transition: color .2s;
  }
  .footer-links a:hover { color: var(--muted); }
  .footer-copy { font-size: .68rem; font-weight: 300; color: var(--wire2); }

  /* REVEAL */
  .reveal { opacity: 0; transform: translateY(20px); transition: opacity .5s ease, transform .5s ease; }
  .reveal.visible { opacity: 1; transform: translateY(0); }

  /* HERO ENTRY */
  @keyframes fadeUp { from{opacity:0;transform:translateY(24px);} to{opacity:1;transform:translateY(0);} }
  .anim { opacity: 0; animation: fadeUp .6s ease forwards; }
  .a1{animation-delay:.1s;} .a2{animation-delay:.2s;} .a3{animation-delay:.3s;} .a4{animation-delay:.4s;}

  @keyframes spin { from{transform:rotate(0deg);} to{transform:rotate(360deg);} }
  .spinning { display: inline-block; animation: spin .8s linear infinite; }

  /* RESPONSIVE */
  @media(max-width:900px){
    .nav { padding: 0 1.5rem; }
    .nav-links { display: none; }
    .nav-burger { display: flex; }
    .container { padding: 0 1.5rem; }
    .hero { grid-template-columns: 1fr; }
    .hero-left { padding: 4rem 1.5rem 2.5rem; }
    .hero-right { padding: 2.5rem 1.5rem 4rem; border-left: none; border-top: 1px solid var(--wire); }
    .hero-stats { grid-template-columns: 1fr 1fr; }
    .sol-grid { grid-template-columns: 1fr; }
    .prod-grid, .prod-grid.rev { grid-template-columns: 1fr; direction: ltr; gap: 3rem; }
    .prod-visual { order: -1; }
    .quote-grid { grid-template-columns: 1fr; gap: 3rem; }
    .contact-grid { grid-template-columns: 1fr; gap: 3rem; }
    footer { padding: 1.5rem; flex-direction: column; text-align: center; }
    .footer-links { justify-content: center; }
    .sec-sols, .sec-quote, .sec-contact, .prod-section { padding: 5rem 0; }
  }
  @media(max-width:600px){
    .hero-h1 { font-size: 2.4rem; }
    .stat { padding: 1.5rem 1.2rem; }
    .stat-n { font-size: 2rem; }
    .form-row { grid-template-columns: 1fr; }
    .contact-deco { font-size: 3.5rem; }
  }
`

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#e85d26" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
)

export default function Home() {
  const [form, setForm] = useState({ nombre: '', empresa: '', telefono: '', solucion: '', notas: '' })
  const [status, setStatus] = useState(null) // null | 'loading' | 'success' | 'error'
  const [errMsg, setErrMsg] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async () => {
    if (!form.nombre || !form.telefono || !form.solucion) {
      setStatus('error'); setErrMsg('Por favor completa nombre, teléfono y solución de interés.'); return
    }
    setStatus('loading')
    try {
      const res = await fetch('/api/cotizacion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      if (!res.ok) throw new Error()
      setStatus('success')
      setForm({ nombre: '', empresa: '', telefono: '', solucion: '', notas: '' })
      const txt = `Hola AppNovaDev! Me interesa una cotización 🙌%0ANombre: ${form.nombre}%0AEmpresa: ${form.empresa||'—'}%0ASolución: ${form.solucion}%0ANotas: ${form.notas||'—'}`
      window.open(`https://wa.me/528140708016?text=${txt}`, '_blank')
    } catch {
      setStatus('error'); setErrMsg('Hubo un error. Por favor escríbenos directamente por WhatsApp.')
    }
  }

  // Scroll reveal
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } })
    }, { threshold: 0.1 })
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  const QR_PATTERN = [
    1,1,1,1,1,1,1,0,1,0,1,
    1,0,0,0,0,0,1,0,1,1,1,
    1,0,1,1,1,0,1,1,0,1,1,
    1,0,1,1,1,0,1,0,1,0,0,
    1,0,1,1,1,0,1,1,1,0,1,
    1,0,0,0,0,0,1,0,0,1,0,
    1,1,1,1,1,1,1,1,1,1,1,
    0,1,0,1,0,1,0,1,0,1,0,
    1,1,1,0,1,1,0,1,1,0,1,
    1,0,0,1,0,0,1,0,1,1,0,
    1,1,1,1,0,1,1,1,0,1,1,
  ]

  return (
    <>
      <Head>
        <title>AppNovaDev — Tecnología que transforma negocios</title>
        <meta name="description" content="Soluciones digitales para restaurantes, comunidades y empresas. FoodRestCo POS, NetFactorQR y soporte técnico especializado." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </Head>

      <style>{STYLES}</style>

      {/* ── NAV */}
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        <a href="#" className="nav-logo">AppNova<span>Dev</span></a>
        <ul className="nav-links" id="navLinks">
          {['#soluciones','#qr','#pos','#cotizacion','#contacto'].map((href,i) => (
            <li key={i}><a href={href} onClick={() => setMenuOpen(false)}>
              {['Soluciones','NetFactorQR','FoodRestCo','Cotización','Contacto'][i]}
            </a></li>
          ))}
        </ul>
        <a href="#cotizacion" className="nav-cta">Solicitar cotización</a>
        <button className="nav-burger" onClick={() => setMenuOpen(o => !o)} aria-label="Menú">
          <span className={menuOpen ? 'burger-s1' : ''}></span>
          <span className={menuOpen ? 'burger-s2' : ''}></span>
          <span className={menuOpen ? 'burger-s3' : ''}></span>
        </button>
      </nav>

      {/* ── HERO */}
      <section className="hero" id="inicio">
        <div className="hero-bg"><div className="hero-grid"></div></div>
        <div className="hero-left">
          <div className="hero-pill anim a1">
            <div className="hero-pill-dot"></div>
            <span>Soluciones digitales para negocios</span>
          </div>
          <h1 className="hero-h1 anim a2">
            Tecnología que<br/><em>transforma</em><br/>tu negocio
          </h1>
          <p className="hero-desc anim a3">
            Digitalizamos la operación de restaurantes, comunidades y empresas con software robusto, fácil de usar y diseñado para crecer contigo.
          </p>
          <div className="hero-actions anim a4">
            <a href="#soluciones" className="btn-primary">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              Ver soluciones
            </a>
            <a href="#cotizacion" className="btn-ghost">Solicitar cotización</a>
          </div>
        </div>
        <div className="hero-right anim a3">
          <div className="hero-stats">
            {[['100','+ ','Clientes activos'],['24','/7','Soporte disponible'],['3','+ ','Soluciones'],['5','+ ','Años de experiencia']].map(([n,s,l]) => (
              <div className="stat" key={l}>
                <div className="stat-n">{n}<sub>{s}</sub></div>
                <div className="stat-l">{l}</div>
              </div>
            ))}
          </div>
          <div className="hero-tag"><span>// Código limpio · Diseño excepcional · Resultados medibles</span></div>
        </div>
      </section>

      {/* ── SOLUCIONES */}
      <section className="sec-sols" id="soluciones">
        <div className="container">
          <div className="sol-header">
            <div className="sec-tag">01 — Nuestras Soluciones</div>
            <h2 className="sec-h">Todo para <em>digitalizar</em> tu operación</h2>
            <p className="sec-sub" style={{margin:'0 auto'}}>Tres productos especializados construidos para resolver problemas reales con tecnología de vanguardia.</p>
          </div>
          <div className="sol-grid">
            {[
              {num:'01', href:'#qr', name:'NetFactorQR', desc:'Control de acceso inteligente para comunidades residenciales. QR dinámicos con expiración automática, historial completo y panel administrativo.', link:'Conocer más',
                icon:<svg viewBox="0 0 24 24" fill="none" stroke="#e85d26" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="3" height="3"/><rect x="18" y="18" width="3" height="3"/></svg>},
              {num:'02', href:'#pos', name:'FoodRestCo', desc:'Sistema POS completo para restaurantes: mesas, cocina, cobros y reportes desde cualquier dispositivo, sin instalar nada, multi-usuario.', link:'Conocer más',
                icon:<svg viewBox="0 0 24 24" fill="none" stroke="#e85d26" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="1"/><path d="M8 21h8M12 17v4"/><path d="M6 8h4M6 12h8"/></svg>},
              {num:'03', href:'#cotizacion', name:'Soporte, CCTV & Redes', desc:'Soporte técnico especializado, instalación de cámaras de seguridad y configuración de redes para mantener tu operación segura y conectada.', link:'Cotizar ahora',
                icon:<svg viewBox="0 0 24 24" fill="none" stroke="#e85d26" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 1v3M12 20v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M1 12h3M20 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12"/></svg>},
            ].map((s,i) => (
              <div className="sol-card reveal" key={i}>
                <div className="sol-num">{s.num}</div>
                <div className="sol-icon">{s.icon}</div>
                <div className="sol-name">{s.name}</div>
                <p className="sol-desc">{s.desc}</p>
                <a href={s.href} className="sol-link">{s.link}</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NETFACTORQR */}
      <section className="prod-section" id="qr">
        <div className="container">
          <div className="prod-grid">
            <div className="prod-content">
              <div className="sec-tag">02 — NetFactorQR</div>
              <h2 className="sec-h">Acceso inteligente para <em>comunidades</em></h2>
              <p className="sec-sub">Olvídate de los controles manuales. QR dinámicos con expiración automática para invitar visitantes de forma segura.</p>
              <div className="prod-features">
                {['QR dinámicos con expiración programable','Compartir fácil por WhatsApp y redes sociales','Escaneo instantáneo por guardias de seguridad','Historial completo de entradas y salidas','Panel de administración para la directiva'].map((f,i) => (
                  <div className="prod-feature reveal" key={i}>
                    <div className="feat-check"><CheckIcon /></div>
                    <span>{f}</span>
                  </div>
                ))}
              </div>
              <a href="#cotizacion" className="btn-primary">Solicitar demo</a>
            </div>
            <div className="prod-visual">
              <div className="qr-visual">
                <div className="qr-label">Acceso QR Generado</div>
                <div className="qr-grid">
                  {QR_PATTERN.map((b,i) => <div key={i} className={`qr-cell${b?' on':''}`}></div>)}
                </div>
                <div className="qr-expire">Expira en <strong>4h 23m</strong></div>
                <div className="qr-status">
                  <div className="qr-status-dot"></div>
                  <span>Código activo · Listo para escanear</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOODRESTCO */}
      <section className="prod-section" id="pos">
        <div className="container">
          <div className="prod-grid rev">
            <div className="prod-content">
              <div className="sec-tag">03 — FoodRestCo</div>
              <h2 className="sec-h">Tu restaurante, <em>sin complicaciones</em></h2>
              <p className="sec-sub">Sistema POS diseñado para restaurantes mexicanos. Control total de mesas, órdenes, cocina y reportes desde cualquier dispositivo.</p>
              <div className="prod-features">
                {['Control de mesas en tiempo real, multi-dispositivo','Tickets automáticos a cocina y barra','Roles diferenciados: admin, cajero y mesero','Cobro en efectivo, tarjeta o transferencia','Reportes, corte X y Z, delivery y para llevar'].map((f,i) => (
                  <div className="prod-feature reveal" key={i}>
                    <div className="feat-check"><CheckIcon /></div>
                    <span>{f}</span>
                  </div>
                ))}
              </div>
              <a href="https://www.foodrestco.com/" target="_blank" rel="noreferrer" className="btn-primary">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/></svg>
                Ver FoodRestCo
              </a>
            </div>
            <div className="prod-visual">
              <div className="pos-mock">
                <div className="pos-topbar">
                  <div className="pos-dot" style={{background:'#ff5f57'}}></div>
                  <div className="pos-dot" style={{background:'#febc2e'}}></div>
                  <div className="pos-dot" style={{background:'#28c840'}}></div>
                  <span className="pos-title">FoodRestCo · Salón Principal</span>
                </div>
                <div className="pos-body">
                  <div className="pos-sec-label">Mesas</div>
                  <div className="pos-tables">
                    {['Mesa 1','Mesa 2','Mesa 3','Mesa 4','Mesa 5','Mesa 6'].map((m,i) => (
                      <div key={i} className={`pos-table${[0,2,4].includes(i)?' active':''}`}>{m}</div>
                    ))}
                  </div>
                  <div className="pos-sec-label">Orden activa — Mesa 1</div>
                  <div className="pos-row"><span>2× Tacos de Pastor</span><span>$120</span></div>
                  <div className="pos-row"><span>1× Agua de Horchata</span><span>$35</span></div>
                  <div className="pos-row"><span>1× Quesadilla</span><span>$65</span></div>
                  <div className="pos-row total"><span>Total</span><span>$220</span></div>
                  <div className="pos-btns">
                    <div className="pos-btn main">Cobrar</div>
                    <div className="pos-btn sec">Dividir</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── COTIZACIÓN */}
      <section className="sec-quote" id="cotizacion">
        <div className="container">
          <div className="quote-grid">
            <div>
              <div className="sec-tag">04 — Cotización</div>
              <h2 className="sec-h">Una solución <em>diseñada</em><br/>para tu negocio</h2>
              <p className="sec-sub">No cobramos de más por lo que no necesitas. Cuéntanos cómo es tu operación y te preparamos una propuesta sin compromiso.</p>
              <div className="quote-benefits">
                {[
                  {title:'Sin compromiso', desc:'Te enviamos la propuesta y tú decides si avanzamos.',
                    icon:<svg viewBox="0 0 24 24" fill="none" stroke="#e85d26" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>},
                  {title:'Respuesta en menos de 24h', desc:'Un asesor te contacta con tu cotización a la brevedad.',
                    icon:<svg viewBox="0 0 24 24" fill="none" stroke="#e85d26" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>},
                  {title:'Precio justo a tu medida', desc:'Pagas solo por lo que realmente necesitas.',
                    icon:<svg viewBox="0 0 24 24" fill="none" stroke="#e85d26" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>},
                ].map((b,i) => (
                  <div className="benefit reveal" key={i}>
                    <div className="benefit-ico">{b.icon}</div>
                    <div>
                      <div className="benefit-title">{b.title}</div>
                      <div className="benefit-desc">{b.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="form-wrap">
              <div className="form-heading">Solicita tu cotización gratuita</div>
              <div className="form-sub">Completa el formulario y te contactamos a la brevedad.</div>
              <div className="form-row">
                <div className="field">
                  <label>Nombre *</label>
                  <input name="nombre" value={form.nombre} onChange={handleChange} placeholder="Tu nombre" />
                </div>
                <div className="field">
                  <label>Empresa</label>
                  <input name="empresa" value={form.empresa} onChange={handleChange} placeholder="Nombre de tu negocio" />
                </div>
              </div>
              <div className="field">
                <label>WhatsApp / Teléfono *</label>
                <input name="telefono" type="tel" value={form.telefono} onChange={handleChange} placeholder="+52 81 0000 0000" />
              </div>
              <div className="field">
                <label>¿Qué solución te interesa? *</label>
                <select name="solucion" value={form.solucion} onChange={handleChange}>
                  <option value="">Selecciona una opción</option>
                  <option>FoodRestCo — Sistema POS para restaurante</option>
                  <option>NetFactorQR — Control de acceso residencial</option>
                  <option>Soporte técnico / CCTV / Redes</option>
                  <option>Varias soluciones</option>
                </select>
              </div>
              <div className="field">
                <label>Cuéntanos más (opcional)</label>
                <textarea name="notas" value={form.notas} onChange={handleChange} rows={3} placeholder="¿Cuántas mesas? ¿Sucursales? ¿Algún requerimiento especial?" />
              </div>
              <button className="form-submit" onClick={handleSubmit} disabled={status === 'loading'}>
                {status === 'loading'
                  ? <><span className="spinning">⟳</span> Enviando...</>
                  : <>Solicitar cotización gratuita <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg></>
                }
              </button>
              {status === 'success' && <div className="form-msg ok">✓ ¡Listo! Recibimos tu solicitud. Te contactamos pronto. También abrimos WhatsApp para que puedas escribirnos directamente.</div>}
              {status === 'error'   && <div className="form-msg err">⚠ {errMsg}</div>}
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACTO */}
      <section className="sec-contact" id="contacto">
        <div className="container">
          <div className="contact-grid">
            <div>
              <div className="contact-deco">Hola.</div>
              <div className="sec-tag">05 — Contacto</div>
              <h2 className="sec-h">¿Listo para dar el <em>salto digital?</em></h2>
              <p className="sec-sub">Contáctanos directamente y descubre cómo podemos transformar tu operación.</p>
            </div>
            <div>
              <div className="contact-items">
                {[
                  {href:'https://wa.me/528140708016', label:'WhatsApp', val:'+52 81 4070 8016',
                    icon:<svg viewBox="0 0 24 24" fill="none" stroke="#e85d26" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/><path d="M9 10c0 5 6 5 6 0"/></svg>},
                  {href:'mailto:contacto@appnovadev.com', label:'Email', val:'contacto@appnovadev.com',
                    icon:<svg viewBox="0 0 24 24" fill="none" stroke="#e85d26" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 8 10-8"/></svg>},
                  {href:'tel:+528140708016', label:'Teléfono', val:'+52 81 4070 8016',
                    icon:<svg viewBox="0 0 24 24" fill="none" stroke="#e85d26" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.5 2 2 0 0 1 3.59 1.3h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l1.06-.87a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.7 16.92z"/></svg>},
                ].map((c,i) => (
                  <a key={i} className="contact-item reveal" href={c.href} target={c.href.startsWith('http')?'_blank':undefined} rel="noreferrer">
                    <div className="contact-ico">{c.icon}</div>
                    <div>
                      <div className="contact-label">{c.label}</div>
                      <div className="contact-val">{c.val}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER */}
      <footer>
        <a href="#" className="footer-logo">AppNova<span>Dev</span></a>
        <ul className="footer-links">
          {[['#soluciones','Soluciones'],['#qr','NetFactorQR'],['#pos','FoodRestCo'],['#cotizacion','Cotización'],['#contacto','Contacto']].map(([href,label]) => (
            <li key={label}><a href={href}>{label}</a></li>
          ))}
        </ul>
        <p className="footer-copy">© 2026 AppNovaDev. Todos los derechos reservados.</p>
      </footer>
    </>
  )
}
