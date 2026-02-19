import { useState, useEffect } from 'react';
import api from '../api/api';

const PropertyManagement = () => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (user?.role !== 'admin') {
      return <Navigate to="/unauthorized" />;
  }


  const [properties, setProperties] = useState([]);
  const [form, setForm] = useState({ name: '', price: '', image: null });

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    const { data } = await api.get('/api/properties');
    setProperties(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', form.name);
    formData.append('price', form.price);
    formData.append('image', form.image);

    try {
      await api.post('/api/properties', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      fetchProperties();
    
    } catch (error) {
      console.error('Error al crear la propiedad:', error.response?.data || error.message);
    }
  };

  const deleteProperty = async (id) => {
    await api.delete(`/api/properties/${id}`);
    fetchProperties();
  };

  return (
    <div>
      <h2>Gestionar Propiedades</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Nombre de la Propiedad"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>
        <div className="mb-3">
          <input
            type="number"
            className="form-control"
            placeholder="Precio"
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />
        </div>
        <div className="mb-3">
          <input
            type="file"
            className="form-control"
            onChange={(e) => setForm({ ...form, image: e.target.files[0] })}
          />
        </div>
        <button type="submit" className="btn btn-primary">Agregar</button>
      </form>

      <ul className="list-group mt-4">
        {(properties !== undefined) && properties.map((prop) => (
          <li key={prop._id} className="list-group-item d-flex justify-content-between align-items-center">
            {prop.name} - ${prop.price}
            <img src={prop.imageUrl} alt={prop.name} className="img-thumbnail" width={300} />
            <button className="btn btn-danger" onClick={() => deleteProperty(prop._id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PropertyManagement;