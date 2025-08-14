import React, { useState, useEffect } from "react";

const KYCActividadForm = () => {
  const [form, setForm] = useState({
    id: "",
    acteconomica: "",
    sector: "",
    descripcion: "",
    directorgeneral: "",
    pep: false,
    lugar: "",
  });

  const [message, setMessage] = useState("");
  const [dateTime, setDateTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setDateTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setForm({ ...form, [name]: checked });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Adjust the URL to match your FastAPI backend
    const url = "http://localhost:8000/kyc-actividad/create";
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          parameter: {
            ...form,
            id: form.id ? parseInt(form.id) : undefined,
          },
        }),
      });
      if (response.ok) {
        setMessage("Actividad KYC creada exitosamente.");
        setForm({
          id: "",
          acteconomica: "",
          sector: "",
          descripcion: "",
          directorgeneral: "",
          pep: false,
          lugar: "",
        });
      } else {
        setMessage("Error al crear actividad KYC.");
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
          minWidth: 400,
          width: "100%",
          maxWidth: 500,
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 12, color: "#718096", fontSize: 15 }}>
          {dateTime.toLocaleDateString()} {dateTime.toLocaleTimeString()}
        </div>
        <h3 style={{ textAlign: "center", marginBottom: 24, color: "#2d3748" }}>Nueva Actividad KYC</h3>
        
        <div style={{ display: "flex", alignItems: "center", marginBottom: 18 }}>
          <label style={{ minWidth: 120, marginRight: 12, color: "#4a5568", fontWeight: 500, textAlign: "right" }}>ID:</label>
          <input
            type="number"
            name="id"
            value={form.id}
            onChange={handleChange}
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
          <label style={{ minWidth: 120, marginRight: 12, color: "#4a5568", fontWeight: 500, textAlign: "right" }}>Act. Económica:</label>
          <input
            type="text"
            name="acteconomica"
            value={form.acteconomica}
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
          <label style={{ minWidth: 120, marginRight: 12, color: "#4a5568", fontWeight: 500, textAlign: "right" }}>Sector:</label>
          <input
            type="text"
            name="sector"
            value={form.sector}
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

        <div style={{ display: "flex", alignItems: "flex-start", marginBottom: 18 }}>
          <label style={{ minWidth: 120, marginRight: 12, color: "#4a5568", fontWeight: 500, textAlign: "right", marginTop: 10 }}>Descripción:</label>
          <textarea
            name="descripcion"
            value={form.descripcion}
            onChange={handleChange}
            required
            rows={3}
            style={{
              flex: 1,
              padding: "10px 12px",
              border: "1px solid #cbd5e0",
              borderRadius: 6,
              fontSize: 16,
              outline: "none",
              transition: "border 0.2s",
              marginBottom: 2,
              resize: "vertical",
              fontFamily: "inherit",
            }}
          />
        </div>

        <div style={{ display: "flex", alignItems: "center", marginBottom: 18 }}>
          <label style={{ minWidth: 120, marginRight: 12, color: "#4a5568", fontWeight: 500, textAlign: "right" }}>Director General:</label>
          <input
            type="text"
            name="directorgeneral"
            value={form.directorgeneral}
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
          <label style={{ minWidth: 120, marginRight: 12, color: "#4a5568", fontWeight: 500, textAlign: "right" }}>PEP:</label>
          <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
            <input
              type="checkbox"
              name="pep"
              checked={form.pep}
              onChange={handleChange}
              style={{
                width: 18,
                height: 18,
                marginRight: 8,
                cursor: "pointer",
              }}
            />
            <span style={{ color: "#4a5568", fontSize: 14 }}>Persona Expuesta Políticamente</span>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", marginBottom: 24 }}>
          <label style={{ minWidth: 120, marginRight: 12, color: "#4a5568", fontWeight: 500, textAlign: "right" }}>Lugar:</label>
          <input
            type="text"
            name="lugar"
            value={form.lugar}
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
            padding: "12px 16px",
            background: "#4299e1",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            fontSize: 16,
            fontWeight: 500,
            cursor: "pointer",
            transition: "background 0.2s",
            marginBottom: 16,
          }}
          onMouseOver={(e) => (e.currentTarget.style.background = "#3182ce")}
          onMouseOut={(e) => (e.currentTarget.style.background = "#4299e1")}
        >
          Crear Actividad KYC
        </button>

        {message && (
          <div
            style={{
              padding: "12px 16px",
              borderRadius: 6,
              textAlign: "center",
              fontSize: 14,
              fontWeight: 500,
              background: message.includes("exitosamente") ? "#c6f6d5" : "#fed7d7",
              color: message.includes("exitosamente") ? "#22543d" : "#742a2a",
            }}
          >
            {message}
          </div>
        )}
      </form>
    </div>
  );
};

export default KYCActividadForm;
