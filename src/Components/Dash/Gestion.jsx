const API_URL = 'http://localhost:8000/api/asignaturas';

import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Edit2, Trash2, PlusCircle, FileText, BookOpen, Image, GraduationCap, TrendingUp, Plus, X, Crown } from 'lucide-react';

const Gestion = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [datos, setDatos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(null);

  // 🔄 Cargar asignaturas desde la API al montar
  useEffect(() => {
    const fetchAsignaturas = async () => {
      try {
        setLoading(true);
        setApiError(null);

        const res = await fetch(API_URL, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' },
        });

        if (!res.ok) {
          throw new Error(`Error HTTP ${res.status}`);
        }

        const data = await res.json();

        const mapeados = data.map(a => ({
          id: a.id,
          nombre: a.nombre,
          descripcion: a.descripcion || '',
          Grado: a.grado || '',
          Nivel: a.nivel || '',
          imagen: 'https://via.placeholder.com/50',
          // si en tu API luego agregas is_premium o similar, lo puedes mapear aquí
          isPremium: a.isPremium ?? a.is_premium ?? false,
        }));

        setDatos(mapeados);
      } catch (err) {
        console.error('Error cargando asignaturas:', err);
        setApiError(err.message || 'Error al cargar asignaturas');
      } finally {
        setLoading(false);
      }
    };

    fetchAsignaturas();
  }, []);

  // 🔹 Agregar asignatura usando la API
  const agregarAsignatura = async (nuevaAsignatura) => {
    try {
      // aquí asumimos que el modal ya validó campos requeridos
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre: nuevaAsignatura.nombre,
          descripcion: nuevaAsignatura.descripcion,
          grado: nuevaAsignatura.Grado,
          nivel: nuevaAsignatura.Nivel,
          // no mandamos isPremium porque tu tabla no lo tiene (de momento)
        }),
      });

      if (!res.ok) {
        const raw = await res.text();
        throw new Error(`Error al crear asignatura: ${raw}`);
      }

      const creada = await res.json();

      const asignaturaCompleta = {
        id: creada.id,
        nombre: creada.nombre,
        descripcion: creada.descripcion || '',
        Grado: creada.grado || '',
        Nivel: creada.nivel || '',
        imagen: nuevaAsignatura.imagen || 'https://via.placeholder.com/50',
        isPremium: nuevaAsignatura.isPremium ?? false,
      };

      setDatos(prevDatos => [...prevDatos, asignaturaCompleta]);
      setIsModalOpen(false);
    } catch (err) {
      console.error(err);
      alert(err.message || 'Error al guardar la asignatura');
    }
  };

  // ⚡ Cambiar el estado Premium (solo frontend)
  const togglePremium = (id) => {
    setDatos(prevDatos =>
      prevDatos.map(item =>
        item.id === id ? { ...item, isPremium: !item.isPremium } : item
      )
    );
  };

  return (
    <MainContent>
      <TableContainer>
        <TableHeader>
          <HeaderTitle>ASIGNATURAS</HeaderTitle>
          <AddButton onClick={() => setIsModalOpen(true)}>
            <PlusCircle size={20} />
            <span>Agregar</span>
          </AddButton>
        </TableHeader>

        {loading && (
          <p style={{ padding: '1rem 2rem' }}>Cargando asignaturas...</p>
        )}

        {apiError && !loading && (
          <p style={{ padding: '1rem 2rem', color: 'red' }}>
            Error: {apiError}
          </p>
        )}

        {!loading && !apiError && (
          <TableWrapper>
            <Table>
              <thead>
                <tr>
                  <TableCell as="th">#</TableCell>
                  <TableCell as="th">Nombre</TableCell>
                  <TableCell as="th">Imagen</TableCell>
                  <TableCell as="th">Descripción</TableCell>
                  <TableCell as="th">Grado</TableCell>
                  <TableCell as="th">Nivel</TableCell>
                  <TableCell as="th">Tipo</TableCell>
                  <TableCell as="th" align="right">Acciones</TableCell>
                </tr>
              </thead>
              <tbody>
                {datos.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{item.id}</TableCell>
                    <TableCell>
                      <SubjectName>{item.nombre}</SubjectName>
                    </TableCell>
                    <TableCell>
                      <SubjectImageWrapper>
                        <SubjectImage src={item.imagen} alt={item.nombre} />
                      </SubjectImageWrapper>
                    </TableCell>
                    <TableCell>
                      <Description>{item.descripcion}</Description>
                    </TableCell>
                    <TableCell>
                      <Badge color="#7c3aed">{item.Grado}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge color="#10b981">{item.Nivel}</Badge>
                    </TableCell>
                    <TableCell>
                      <SwitchContainer>
                        <SwitchLabel $isPremium={item.isPremium}>
                          {item.isPremium ? (
                            <>
                              <Crown size={14} />
                              Premium
                            </>
                          ) : (
                            'Gratuito'
                          )}
                        </SwitchLabel>
                        <Switch
                          $isOn={item.isPremium}
                          onClick={() => togglePremium(item.id)}
                        >
                          <SwitchToggle $isOn={item.isPremium} />
                        </Switch>
                      </SwitchContainer>
                    </TableCell>
                    <TableCell align="right">
                      <ActionButtons>
                        <ActionButton color="#10b981">
                          <Edit2 size={18} />
                        </ActionButton>
                        <ActionButton color="#ef4444">
                          <Trash2 size={18} />
                        </ActionButton>
                      </ActionButtons>
                    </TableCell>
                  </TableRow>
                ))}
              </tbody>
            </Table>
          </TableWrapper>
        )}
      </TableContainer>

      <PanelAgregar
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={agregarAsignatura}
      />
    </MainContent>
  );
};

// Componente del Panel Modal
const PanelAgregar = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    imagen: '',
    descripcion: '',
    Grado: '',
    Nivel: '',
    isPremium: false,
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    if (!formData.nombre.trim() || !formData.descripcion.trim() || !formData.Grado || !formData.Nivel) {
      alert('Por favor, completa todos los campos obligatorios');
      return;
    }

    onSave(formData);

    setFormData({
      nombre: '',
      imagen: '',
      descripcion: '',
      Grado: '',
      Nivel: '',
      isPremium: false,
    });
  };

  const handleCancel = () => {
    onClose();
    setFormData({
      nombre: '',
      imagen: '',
      descripcion: '',
      Grado: '',
      Nivel: '',
      isPremium: false,
    });
  };

  return (
    <Overlay $isOpen={isOpen} onClick={handleCancel}>
      <Modal $isOpen={isOpen} onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <ModalTitle>
            <BookOpen size={24} />
            Nueva Asignatura
          </ModalTitle>
          <CloseButton onClick={handleCancel}>
            <X size={24} />
          </CloseButton>
        </ModalHeader>

        <FormContainer>
          <FormGroup>
            <Label>
              <FileText size={16} />
              Nombre *
            </Label>
            <Input
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleInputChange}
              placeholder="Ej: Matemáticas Avanzadas"
              required
            />
          </FormGroup>

          <FormGroup>
            <Label>
              <Image size={16} />
              Imagen (URL)
            </Label>
            <Input
              type="text"
              name="imagen"
              value={formData.imagen}
              onChange={handleInputChange}
              placeholder="https://ejemplo.com/imagen.jpg"
            />
          </FormGroup>

          <FormGroup>
            <Label>
              <FileText size={16} />
              Descripción *
            </Label>
            <TextArea
              name="descripcion"
              value={formData.descripcion}
              onChange={handleInputChange}
              placeholder="Describe brevemente el contenido de la asignatura..."
              required
            />
          </FormGroup>

          <FormGroup>
            <Label>
              <GraduationCap size={16} />
              Grado *
            </Label>
            <Select
              name="Grado"
              value={formData.Grado}
              onChange={handleInputChange}
              required
            >
              <option value="">Selecciona un grado</option>
              <option value="Primero">Primero</option>
              <option value="Segundo">Segundo</option>
              <option value="Tercero">Tercero</option>
            </Select>
          </FormGroup>

          <FormGroup>
            <Label>
              <TrendingUp size={16} />
              Nivel *
            </Label>
            <Select
              name="Nivel"
              value={formData.Nivel}
              onChange={handleInputChange}
              required
            >
              <option value="">Selecciona un nivel</option>
              <option value="Básico">Básico</option>
              <option value="Intermedio">Intermedio</option>
              <option value="Avanzado">Avanzado</option>
            </Select>
          </FormGroup>

          <FormGroup>
            <Label>
              <Crown size={16} />
              Tipo de Asignatura
            </Label>
            <SwitchContainer>
              <SwitchLabel $isPremium={formData.isPremium}>
                {formData.isPremium ? (
                  <>
                    <Crown size={14} />
                    Premium
                  </>
                ) : (
                  'Gratuito'
                )}
              </SwitchLabel>
              <Switch
                $isOn={formData.isPremium}
                onClick={() =>
                  setFormData(prev => ({ ...prev, isPremium: !prev.isPremium }))
                }
              >
                <SwitchToggle $isOn={formData.isPremium} />
              </Switch>
            </SwitchContainer>
          </FormGroup>
        </FormContainer>

        <ButtonGroup>
          <SecondaryButton type="button" onClick={handleCancel}>
            <X size={16} />
            Cancelar
          </SecondaryButton>
          <PrimaryButton onClick={handleSubmit}>
            <Plus size={16} />
            Guardar Asignatura
          </PrimaryButton>
        </ButtonGroup>
      </Modal>
    </Overlay>
  );
};

export default Gestion;

/* =============== STYLED COMPONENTS =============== */

const MainContent = styled.div`
  width: 100%;
  padding: 0;
  overflow-y: auto;
  background: transparent;
`;

const TableContainer = styled.div`
  background: white;
  border-radius: 20px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  border: 2px solid transparent;
  transition: all 0.4s ease;

  &:hover {
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
    border-color: #7c3aed;
  }
`;

const TableHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 2rem;
  background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);
  border-bottom: 3px solid #6d28d9;

  @media (max-width: 768px) {
    padding: 1rem 1.5rem;
    flex-wrap: wrap;
    gap: 1rem;
  }
`;

const HeaderTitle = styled.h2`
  color: white;
  font-size: 1.5rem;
  font-weight: 800;
  margin: 0;
  letter-spacing: 1px;
  text-transform: uppercase;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

  @media (max-width: 768px) {
    font-size: 1.2rem;
  }
`;

const AddButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  background: white;
  color: #7c3aed;
  border: none;
  padding: 0.8rem 1.5rem;
  border-radius: 25px;
  cursor: pointer;
  font-weight: 700;
  font-size: 0.95rem;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(255, 255, 255, 0.3);
  text-transform: uppercase;
  letter-spacing: 0.5px;

  &:hover {
    background: #f8fafc;
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(255, 255, 255, 0.4);
  }

  &:active {
    transform: translateY(0);
  }

  @media (max-width: 768px) {
    padding: 0.7rem 1.2rem;
    font-size: 0.9rem;
  }
`;

const TableWrapper = styled.div`
  overflow-x: auto;
  max-height: 600px;
  overflow-y: auto;
  
  &::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
  
  &::-webkit-scrollbar-track {
    background: #f1f5f9;
  }
  
  &::-webkit-scrollbar-thumb {
    background: #cbd5e1;
    border-radius: 4px;
  }
  
  &::-webkit-scrollbar-thumb:hover {
    background: #94a3b8;
  }
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  background: white;

  thead {
    background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
    position: sticky;
    top: 0;
    z-index: 10;
    
    th {
      font-weight: 700;
      color: #1e293b;
      text-transform: uppercase;
      font-size: 0.85rem;
      letter-spacing: 0.5px;
      padding: 1rem;
      border-bottom: 2px solid #cbd5e1;
    }
  }
`;

const TableRow = styled.tr`
  background: white;
  transition: all 0.3s ease;
  border-bottom: 1px solid #f1f5f9;

  &:hover {
    background: linear-gradient(135deg, #fefefe 0%, #f8fafc 100%);
    transform: translateX(5px);
    box-shadow: 0 4px 15px rgba(124, 58, 237, 0.1);
  }

  &:last-child {
    border-bottom: none;
  }
`;

const TableCell = styled.td`
  padding: 1rem;
  text-align: ${props => props.align || 'left'};
  color: #64748b;
  font-size: 0.9rem;
  vertical-align: middle;

  @media (max-width: 768px) {
    padding: 0.8rem 0.5rem;
    font-size: 0.85rem;
  }
`;

const SubjectName = styled.span`
  font-weight: 600;
  color: #1e293b;
  font-size: 1rem;
`;

const SubjectImageWrapper = styled.div`
  display: flex;
  justify-content: center;
`;

const SubjectImage = styled.img`
  width: 50px;
  height: 50px;
  object-fit: cover;
  border-radius: 50%;
  border: 3px solid #e2e8f0;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

  &:hover {
    transform: scale(1.15);
    border-color: #7c3aed;
    box-shadow: 0 4px 15px rgba(124, 58, 237, 0.3);
  }
`;

const Description = styled.span`
  color: #64748b;
  font-size: 0.9rem;
  line-height: 1.4;
`;

const Badge = styled.span`
  display: inline-block;
  padding: 0.4rem 0.9rem;
  border-radius: 20px;
  background: ${props => props.color}15;
  color: ${props => props.color};
  font-weight: 600;
  font-size: 0.8rem;
  border: 2px solid ${props => props.color};
  text-transform: uppercase;
  letter-spacing: 0.3px;
  transition: all 0.3s ease;

  &:hover {
    background: ${props => props.color};
    color: white;
    transform: scale(1.05);
  }
`;

const ActionButtons = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
`;

const ActionButton = styled.button`
  background: ${props => props.color}15;
  border: 2px solid ${props => props.color};
  color: ${props => props.color};
  padding: 8px;
  border-radius: 10px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;

  &:hover {
    background: ${props => props.color};
    color: white;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px ${props => props.color}40;
  }

  &:active {
    transform: translateY(0);
  }
`;

// Estilos del Switch Premium
const SwitchContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
`;

const SwitchLabel = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.85rem;
  font-weight: 600;
  color: ${props => props.$isPremium ? '#f59e0b' : '#64748b'};
  text-transform: uppercase;
  letter-spacing: 0.5px;
  transition: all 0.3s ease;
`;

const Switch = styled.div`
  width: 56px;
  height: 28px;
  background: ${props => props.$isOn 
    ? 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' 
    : '#cbd5e1'};
  border-radius: 14px;
  position: relative;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: ${props => props.$isOn 
    ? '0 4px 12px rgba(245, 158, 11, 0.4)' 
    : '0 2px 8px rgba(0, 0, 0, 0.1)'};

  &:hover {
    transform: scale(1.05);
    box-shadow: ${props => props.$isOn 
      ? '0 6px 16px rgba(245, 158, 11, 0.5)' 
      : '0 4px 12px rgba(0, 0, 0, 0.15)'};
  }

  &:active {
    transform: scale(0.98);
  }
`;

const SwitchToggle = styled.div`
  width: 22px;
  height: 22px;
  background: white;
  border-radius: 50%;
  position: absolute;
  top: 3px;
  left: ${props => props.$isOn ? '31px' : '3px'};
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
  
  ${Switch}:hover & {
    box-shadow: 0 3px 8px rgba(0, 0, 0, 0.3);
  }
`;

// Modal
const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  opacity: ${props => props.$isOpen ? 1 : 0};
  visibility: ${props => props.$isOpen ? 'visible' : 'hidden'};
  transition: all 0.3s ease;
  backdrop-filter: blur(4px);
`;

const Modal = styled.div`
  background: white;
  border-radius: 20px;
  padding: 0;
  max-width: 550px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
  transform: ${props => props.$isOpen ? 'scale(1)' : 'scale(0.95)'};
  transition: transform 0.3s ease;

  &::-webkit-scrollbar {
    width: 8px;
  }
  
  &::-webkit-scrollbar-track {
    background: #f1f5f9;
    border-radius: 10px;
  }
  
  &::-webkit-scrollbar-thumb {
    background: #cbd5e1;
    border-radius: 10px;
  }
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 2rem;
  background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);
  border-bottom: 3px solid #6d28d9;
`;

const ModalTitle = styled.h2`
  margin: 0;
  font-size: 1.5rem;
  font-weight: 800;
  color: white;
  display: flex;
  align-items: center;
  gap: 12px;
  letter-spacing: 0.5px;
  text-transform: uppercase;

  @media (max-width: 768px) {
    font-size: 1.2rem;
  }
`;

const CloseButton = styled.button`
  background: rgba(255, 255, 255, 0.2);
  border: none;
  padding: 8px;
  border-radius: 50%;
  cursor: pointer;
  color: white;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover {
    background: rgba(255, 255, 255, 0.3);
    transform: rotate(90deg);
  }
`;

const FormContainer = styled.div`
  padding: 2rem;

  @media (max-width: 768px) {
    padding: 1.5rem;
  }
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const Label = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 8px;
  font-size: 0.95rem;
  letter-spacing: 0.3px;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.9rem 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  font-size: 0.95rem;
  transition: all 0.3s ease;
  box-sizing: border-box;
  font-family: inherit;
  
  &:focus {
    outline: none;
    border-color: #7c3aed;
    box-shadow: 0 0 0 4px rgba(124, 58, 237, 0.1);
  }

  &::placeholder {
    color: #94a3b8;
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 0.9rem 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  font-size: 0.95rem;
  background: white;
  transition: all 0.3s ease;
  box-sizing: border-box;
  font-family: inherit;
  cursor: pointer;
  
  &:focus {
    outline: none;
    border-color: #7c3aed;
    box-shadow: 0 0 0 4px rgba(124, 58, 237, 0.1);
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 0.9rem 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  font-size: 0.95rem;
  min-height: 100px;
  resize: vertical;
  font-family: inherit;
  transition: all 0.3s.ease;
  box-sizing: border-box;
  
  &:focus {
    outline: none;
    border-color: #7c3aed;
    box-shadow: 0 0 0 4px rgba(124, 58, 237, 0.1);
  }

  &::placeholder {
    color: #94a3b8;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  padding: 1.5rem 2rem;
  border-top: 2px solid #f1f5f9;
  background: linear-gradient(135deg, #fefefe 0%, #f8fafc 100%);

  @media (max-width: 768px) {
    padding: 1rem 1.5rem;
  }
`;

const Button = styled.button`
  padding: 0.9rem 1.8rem;
  border-radius: 25px;
  font-weight: 700;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  border: none;
  text-transform: uppercase;
  letter-spacing: 0.5px;

  @media (max-width: 768px) {
    padding: 0.7rem 1.3rem;
    font-size: 0.85rem;
  }
`;

const PrimaryButton = styled(Button)`
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(16, 185, 129, 0.3);
  
  &:hover {
    background: linear-gradient(135deg, #059669 0%, #047857 100%);
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(16, 185, 129, 0.4);
  }
  
  &:active {
    transform: translateY(0);
  }
`;

const SecondaryButton = styled(Button)`
  background: #f1f5f9;
  color: #64748b;
  border: 2px solid #e2e8f0;
  
  &:hover {
    background: #e2e8f0;
    color: #475569;
    border-color: #cbd5e1;
  }
`;
