import { useState, useEffect } from 'react';
import jsPDF from 'jspdf';

// Interface for Cartera model
export interface Cartera {
  id: number;
  ticker: string;
  cantidad: number;
  costo: number;
  preciomercado: number;
  valuacion: number;
}

const baseURL = "http://localhost:8001/cartera/";

const ITEMS_PER_PAGE = 5;

function CarteraTable() {
  const [cartera, setCartera] = useState<Cartera[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState<keyof Cartera>('id');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [dateTime, setDateTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setDateTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    fetch(baseURL)
      .then((res) => {
        if (!res.ok) throw new Error('Error al obtener la cartera');
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data.result)) {
          setCartera(data.result);
        } else {
          setCartera([]);
        }
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, sortField, sortOrder]);

  if (loading) return <p>Cargando...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;
  if (!cartera) return <p>No hay datos de cartera.</p>;

  // Filter cartera by search term (case-insensitive, all fields)
  const filteredCartera = cartera.filter((item) => {
    const term = search.toLowerCase();
    return (
      item.id.toString().includes(term) ||
      (item.ticker ?? '').toLowerCase().includes(term) ||
      item.cantidad.toString().includes(term) ||
      item.costo.toString().includes(term) ||
      item.preciomercado.toString().includes(term) ||
      item.valuacion.toString().includes(term)
    );
  });

  // Sort filtered cartera
  const sortedCartera = [...filteredCartera].sort((a, b) => {
    const aValue = a[sortField];
    const bValue = b[sortField];
    if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  // Pagination
  const totalPages = Math.ceil(sortedCartera.length / ITEMS_PER_PAGE);
  const paginatedCartera = sortedCartera.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Handle sorting
  const handleSort = (field: keyof Cartera) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  // Handle page change
  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // PDF generation
  const handleGeneratePDF = () => {
    if (!cartera || cartera.length === 0) return;
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text('Cartera de Inversiones', 14, 16);
    doc.setFontSize(10);
    const columns = ['ID', 'Ticker', 'Cantidad', 'Costo', 'Precio Mercado', 'Valuación'];
    const rows = cartera.map(c => [
      c.id.toString(), 
      c.ticker, 
      c.cantidad.toString(), 
      c.costo.toString(), 
      c.preciomercado.toString(), 
      c.valuacion.toString()
    ]);
    // Table header
    let y = 26;
    doc.text(columns, 14, y);
    y += 6;
    // Table rows
    rows.forEach(row => {
      doc.text(row, 14, y);
      y += 6;
      if (y > 280) {
        doc.addPage();
        y = 16;
      }
    });
    doc.save('cartera.pdf');
  };

  // Format currency values
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(value);
  };

  // Format number values
  const formatNumber = (value: number) => {
    return new Intl.NumberFormat('es-MX', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value);
  };

  return (
    <div className="table-container">
      <h2>Cartera de Inversiones</h2>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <div style={{ color: '#888', fontSize: '1rem' }}>
          {dateTime.toLocaleDateString()} {dateTime.toLocaleTimeString()}
        </div>
        <button onClick={handleGeneratePDF} className="pdf-btn">Generar PDF</button>
      </div>
      <input
        type="text"
        placeholder="Buscar en cartera..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="search-bar"
      />
      <table>
        <thead>
          <tr>
            <th onClick={() => handleSort('id')} style={{cursor: 'pointer'}} className={sortField === 'id' ? 'sorted' : ''}>
              ID {sortField === 'id' ? (sortOrder === 'asc' ? '▲' : '▼') : ''}
            </th>
            <th onClick={() => handleSort('ticker')} style={{cursor: 'pointer'}} className={sortField === 'ticker' ? 'sorted' : ''}>
              Ticker {sortField === 'ticker' ? (sortOrder === 'asc' ? '▲' : '▼') : ''}
            </th>
            <th onClick={() => handleSort('cantidad')} style={{cursor: 'pointer'}} className={sortField === 'cantidad' ? 'sorted' : ''}>
              Cantidad {sortField === 'cantidad' ? (sortOrder === 'asc' ? '▲' : '▼') : ''}
            </th>
            <th onClick={() => handleSort('costo')} style={{cursor: 'pointer'}} className={sortField === 'costo' ? 'sorted' : ''}>
              Costo {sortField === 'costo' ? (sortOrder === 'asc' ? '▲' : '▼') : ''}
            </th>
            <th onClick={() => handleSort('preciomercado')} style={{cursor: 'pointer'}} className={sortField === 'preciomercado' ? 'sorted' : ''}>
              Precio Mercado {sortField === 'preciomercado' ? (sortOrder === 'asc' ? '▲' : '▼') : ''}
            </th>
            <th onClick={() => handleSort('valuacion')} style={{cursor: 'pointer'}} className={sortField === 'valuacion' ? 'sorted' : ''}>
              Valuación {sortField === 'valuacion' ? (sortOrder === 'asc' ? '▲' : '▼') : ''}
            </th>
          </tr>
        </thead>
        <tbody>
          {paginatedCartera.length === 0 ? (
            <tr><td colSpan={6}>No hay datos de cartera que coincidan.</td></tr>
          ) : (
            paginatedCartera.map((item) => (
              <tr key={`${item.id}-${item.ticker}`}>
                <td>{item.id}</td>
                <td>{item.ticker}</td>
                <td>{formatNumber(item.cantidad)}</td>
                <td>{formatCurrency(item.costo)}</td>
                <td>{formatCurrency(item.preciomercado)}</td>
                <td>{formatCurrency(item.valuacion)}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="pagination">
          <button onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1}>&laquo;</button>
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              onClick={() => goToPage(i + 1)}
              className={currentPage === i + 1 ? 'active' : ''}
            >
              {i + 1}
            </button>
          ))}
          <button onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages}>&raquo;</button>
        </div>
      )}
    </div>
  );
}

export default CarteraTable;
