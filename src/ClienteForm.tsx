import React, { useState, useEffect } from "react";

const ClienteForm = () => {
  const [form, setForm] = useState({
    nombre: "",
    correo: "",
    direccion: "",
    telefono: "",
    rfc: "",
    tipocuenta: "",
  });

  const [message, setMessage] = useState("");
  const [dateTime, setDateTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setDateTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Adjust the URL to match your FastAPI backend
    const url = "http://localhost:8000/cliente/create";
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          parameter: form,
        }),
      });
      if (response.ok) {
        setMessage("Cliente creado exitosamente.");
        setForm({ nombre: "", correo: "", direccion: "", telefono: "", rfc: "", tipocuenta: "" });
      } else {
        setMessage("Error al crear cliente.");
      }
    } catch (error) {
      setMessage("Error de red.");
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f4f6fb" }}>
      <form
        onSubmit={handleSubmit}
        style={{
          background: "#fff",
          padding: "2rem 2.5rem",
          borderRadius: "12px",
          boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
          minWidth: 340,
          width: "100%",
          maxWidth: 400,
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 12, color: "#718096", fontSize: 15 }}>
          {dateTime.toLocaleDateString()} {dateTime.toLocaleTimeString()}
        </div>
        <h3 style={{ textAlign: "center", marginBottom: 24, color: "#2d3748" }}>Cliente Nuevo</h3>
        <div style={{ display: "flex", alignItems: "center", marginBottom: 18 }}>
          <label style={{ minWidth: 90, marginRight: 12, color: "#4a5568", fontWeight: 500, textAlign: "right" }}>Nombre:</label>
          <input
            type="text"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            required
            style={{
              flex: 1,
              padding: "10px 12px",
              border: "1px solid #cbd5e0",
              borderRadius: 6,
              fontSize: 16,
              outline: "none",
              transition: "border 0.2s",
              marginBottom: 2,
            }}
          />
        </div>
        <div style={{ display: "flex", alignItems: "center", marginBottom: 18 }}>
          <label style={{ minWidth: 90, marginRight: 12, color: "#4a5568", fontWeight: 500, textAlign: "right" }}>Correo:</label>
          <input
            type="email"
            name="correo"
            value={form.correo}
            onChange={handleChange}
            required
            style={{
              flex: 1,
              padding: "10px 12px",
              border: "1px solid #cbd5e0",
              borderRadius: 6,
              fontSize: 16,
              outline: "none",
              transition: "border 0.2s",
              marginBottom: 2,
            }}
          />
        </div>
        <div style={{ display: "flex", alignItems: "center", marginBottom: 18 }}>
          <label style={{ minWidth: 90, marginRight: 12, color: "#4a5568", fontWeight: 500, textAlign: "right" }}>Dirección:</label>
          <input
            type="text"
            name="direccion"
            value={form.direccion}
            onChange={handleChange}
            required
            style={{
              flex: 1,
              padding: "10px 12px",
              border: "1px solid #cbd5e0",
              borderRadius: 6,
              fontSize: 16,
              outline: "none",
              transition: "border 0.2s",
              marginBottom: 2,
            }}
          />
        </div>
        <div style={{ display: "flex", alignItems: "center", marginBottom: 22 }}>
          <label style={{ minWidth: 90, marginRight: 12, color: "#4a5568", fontWeight: 500, textAlign: "right" }}>Teléfono:</label>
          <input
            type="text"
            name="telefono"
            value={form.telefono}
            onChange={handleChange}
            required
            style={{
              flex: 1,
              padding: "10px 12px",
              border: "1px solid #cbd5e0",
              borderRadius: 6,
              fontSize: 16,
              outline: "none",
              transition: "border 0.2s",
              marginBottom: 2,
            }}
          />
        </div>
        <div style={{ display: "flex", alignItems: "center", marginBottom: 18 }}>
          <label style={{ minWidth: 90, marginRight: 12, color: "#4a5568", fontWeight: 500, textAlign: "right" }}>RFC:</label>
          <input
            type="text"
            name="rfc"
            value={form.rfc}
            onChange={handleChange}
            required
            style={{
              flex: 1,
              padding: "10px 12px",
              border: "1px solid #cbd5e0",
              borderRadius: 6,
              fontSize: 16,
              outline: "none",
              transition: "border 0.2s",
              marginBottom: 2,
            }}
          />
        </div>
        <div style={{ display: "flex", alignItems: "center", marginBottom: 22 }}>
          <label style={{ minWidth: 90, marginRight: 12, color: "#4a5568", fontWeight: 500, textAlign: "right" }}>Tipo Cuenta:</label>
          <input
            type="text"
            name="tipocuenta"
            value={form.tipocuenta}
            onChange={handleChange}
            required
            style={{
              flex: 1,
              padding: "10px 12px",
              border: "1px solid #cbd5e0",
              borderRadius: 6,
              fontSize: 16,
              outline: "none",
              transition: "border 0.2s",
              marginBottom: 2,
            }}
          />
        </div>
        <button
          type="submit"
            style={{
            width: "100%",
            padding: "12px 0",
            background: "#3182ce",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            fontWeight: 600,
            fontSize: 16,
            cursor: "pointer",
            transition: "background 0.2s",
            marginBottom: 10,
          }}
          onMouseOver={e => (e.currentTarget.style.background = '#2563eb')}
          onMouseOut={e => (e.currentTarget.style.background = '#3182ce')}
        >
          Crear
        </button>
        {message && (
          <p
            style={{
              marginTop: 10,
              color: message.includes("exitosamente") ? "#38a169" : "#e53e3e",
              background: message.includes("exitosamente") ? "#f0fff4" : "#fff5f5",
              padding: "10px 12px",
              borderRadius: 6,
              textAlign: "center",
              fontWeight: 500,
              fontSize: 15,
            }}
          >
            {message}
          </p>
        )}
      </form>
    </div>
  );
};

export default ClienteForm;
