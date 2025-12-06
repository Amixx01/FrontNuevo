import React, { useState } from 'react';
import styled from 'styled-components';
import { Edit2, Trash2, PlusCircle, X, Save, AlertTriangle, BookOpen, FileText, Image } from 'lucide-react';

const Grados = () => {
    // Estado para los cursos
    const [cursos, setCursos] = useState([
        { id: 1, estado: 'Activo', nombre: 'Matemáticas', descripcion: 'Curso de álgebra básica', imagen: 'https://via.placeholder.com/50' },
        { id: 2, estado: 'Inactivo', nombre: 'Historia', descripcion: 'Historia universal moderna', imagen: 'https://via.placeholder.com/50' },
        { id: 3, estado: 'Activo', nombre: 'Biología', descripcion: 'Introducción a la biología celular', imagen: 'https://via.placeholder.com/50' },
        { id: 4, estado: 'Activo', nombre: 'Español', descripcion: 'Desarrollo de habilidades de lectura y escritura', imagen: 'https://via.placeholder.com/50' },
        { id: 5, estado: 'Activo', nombre: 'Inglés', descripcion: 'Introduccion al vocabulario y gramática', imagen: 'https://via.placeholder.com/50' },
    ]);

    // Estados para modales
    const [showAddModal, setShowAddModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [currentCourse, setCurrentCourse] = useState(null);

    // Estado para el formulario
    const [formData, setFormData] = useState({
        nombre: '',
        descripcion: '',
        estado: 'Activo',
        imagen: 'https://via.placeholder.com/50'
    });

    // Manejar cambios en el formulario
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Agregar nuevo curso
    const handleAddCourse = () => {
        if (formData.nombre.trim() && formData.descripcion.trim()) {
            const newCourse = {
                id: Math.max(...cursos.map(c => c.id)) + 1,
                ...formData
            };
            setCursos(prev => [...prev, newCourse]);
            setFormData({ nombre: '', descripcion: '', estado: 'Activo', imagen: 'https://via.placeholder.com/50' });
            setShowAddModal(false);
        }
    };

    // Editar curso
    const handleEditCourse = (course) => {
        setCurrentCourse(course);
        setFormData({
            nombre: course.nombre,
            descripcion: course.descripcion,
            estado: course.estado,
            imagen: course.imagen
        });
        setShowEditModal(true);
    };

    // Guardar cambios de edición
    const handleSaveEdit = () => {
        if (formData.nombre.trim() && formData.descripcion.trim()) {
            setCursos(prev => prev.map(curso => 
                curso.id === currentCourse.id 
                    ? { ...curso, ...formData }
                    : curso
            ));
            setShowEditModal(false);
            setCurrentCourse(null);
            setFormData({ nombre: '', descripcion: '', estado: 'Activo', imagen: 'https://via.placeholder.com/50' });
        }
    };

    // Confirmar eliminación
    const handleDeleteCourse = (course) => {
        setCurrentCourse(course);
        setShowDeleteModal(true);
    };

    // Eliminar curso
    const confirmDelete = () => {
        setCursos(prev => prev.filter(curso => curso.id !== currentCourse.id));
        setShowDeleteModal(false);
        setCurrentCourse(null);
    };

    // Cerrar modales
    const closeModals = () => {
        setShowAddModal(false);
        setShowEditModal(false);
        setShowDeleteModal(false);
        setCurrentCourse(null);
        setFormData({ nombre: '', descripcion: '', estado: 'Activo', imagen: 'https://via.placeholder.com/50' });
    };

    return (
        <MainContent>
            <TableContainer>
                <TableHeader>
                    <HeaderTitle>CURSOS</HeaderTitle>
                    <AddButton onClick={() => setShowAddModal(true)}>
                        <PlusCircle size={20} />
                        <span>Agregar</span>
                    </AddButton>
                </TableHeader>

                <TableWrapper>
                    <Table>
                        <thead>
                            <tr>
                                <TableCell as="th">#</TableCell>
                                <TableCell as="th">Estado</TableCell>
                                <TableCell as="th">Nombre del curso</TableCell>
                                <TableCell as="th">Descripción</TableCell>
                                <TableCell as="th">Imagen</TableCell>
                                <TableCell as="th" align="right">Acciones</TableCell>
                            </tr>
                        </thead>
                        <tbody>     
                            {cursos.map((curso) => (
                                <TableRow key={curso.id}>
                                    <TableCell>{curso.id}</TableCell>
                                    <TableCell>
                                        <StatusBadge status={curso.estado}>
                                            {curso.estado}
                                        </StatusBadge>
                                    </TableCell>
                                    <TableCell>
                                        <CourseName>{curso.nombre}</CourseName>
                                    </TableCell>
                                    <TableCell>
                                        <Description>{curso.descripcion}</Description>
                                    </TableCell>
                                    <TableCell>
                                        <CourseImageWrapper>
                                            <CourseImage src={curso.imagen} alt={curso.nombre} />
                                        </CourseImageWrapper>
                                    </TableCell>
                                    <TableCell align="right">
                                        <ActionButtons>
                                            <ActionButton 
                                                color="#10b981" 
                                                onClick={() => handleEditCourse(curso)}
                                                title="Editar curso"
                                            >
                                                <Edit2 size={18} />
                                            </ActionButton>
                                            <ActionButton 
                                                color="#ef4444"
                                                onClick={() => handleDeleteCourse(curso)}
                                                title="Eliminar curso"
                                            >
                                                <Trash2 size={18} />
                                            </ActionButton>
                                        </ActionButtons>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </tbody>
                    </Table>
                </TableWrapper>
            </TableContainer>

            {/* Modal Agregar */}
            <Overlay $isOpen={showAddModal} onClick={closeModals}>
                <Modal $isOpen={showAddModal} onClick={(e) => e.stopPropagation()}>
                    <ModalHeader>
                        <ModalTitle>
                            <BookOpen size={24} />
                            Agregar Nuevo Curso
                        </ModalTitle>
                        <CloseButton onClick={closeModals}>
                            <X size={24} />
                        </CloseButton>
                    </ModalHeader>
                    <FormContainer>
                        <FormGroup>
                            <Label>
                                <FileText size={16} />
                                Nombre del curso *
                            </Label>
                            <Input
                                type="text"
                                name="nombre"
                                value={formData.nombre}
                                onChange={handleInputChange}
                                placeholder="Ej: Matemáticas Avanzadas"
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
                                placeholder="Describe brevemente el contenido del curso..."
                                rows="3"
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label>
                                <FileText size={16} />
                                Estado *
                            </Label>
                            <Select
                                name="estado"
                                value={formData.estado}
                                onChange={handleInputChange}
                            >
                                <option value="Activo">Activo</option>
                                <option value="Inactivo">Inactivo</option>
                            </Select>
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
                    </FormContainer>
                    <ButtonGroup>
                        <SecondaryButton onClick={closeModals}>
                            <X size={16} />
                            Cancelar
                        </SecondaryButton>
                        <PrimaryButton onClick={handleAddCourse}>
                            <Save size={16} />
                            Guardar Curso
                        </PrimaryButton>
                    </ButtonGroup>
                </Modal>
            </Overlay>

            {/* Modal Editar */}
            <Overlay $isOpen={showEditModal} onClick={closeModals}>
                <Modal $isOpen={showEditModal} onClick={(e) => e.stopPropagation()}>
                    <ModalHeader>
                        <ModalTitle>
                            <BookOpen size={24} />
                            Editar Curso
                        </ModalTitle>
                        <CloseButton onClick={closeModals}>
                            <X size={24} />
                        </CloseButton>
                    </ModalHeader>
                    <FormContainer>
                        <FormGroup>
                            <Label>
                                <FileText size={16} />
                                Nombre del curso *
                            </Label>
                            <Input
                                type="text"
                                name="nombre"
                                value={formData.nombre}
                                onChange={handleInputChange}
                                placeholder="Ej: Matemáticas Avanzadas"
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
                                placeholder="Describe brevemente el contenido del curso..."
                                rows="3"
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label>
                                <FileText size={16} />
                                Estado *
                            </Label>
                            <Select
                                name="estado"
                                value={formData.estado}
                                onChange={handleInputChange}
                            >
                                <option value="Activo">Activo</option>
                                <option value="Inactivo">Inactivo</option>
                            </Select>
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
                    </FormContainer>
                    <ButtonGroup>
                        <SecondaryButton onClick={closeModals}>
                            <X size={16} />
                            Cancelar
                        </SecondaryButton>
                        <PrimaryButton onClick={handleSaveEdit}>
                            <Save size={16} />
                            Guardar Cambios
                        </PrimaryButton>
                    </ButtonGroup>
                </Modal>
            </Overlay>

            {/* Modal Eliminar */}
            <Overlay $isOpen={showDeleteModal} onClick={closeModals}>
                <Modal $isOpen={showDeleteModal} onClick={(e) => e.stopPropagation()}>
                    <ModalHeader>
                        <ModalTitle style={{ color: '#ffffff' }}>
                            <AlertTriangle size={24} />
                            Confirmar Eliminación
                        </ModalTitle>
                        <CloseButton onClick={closeModals}>
                            <X size={24} />
                        </CloseButton>
                    </ModalHeader>
                    <FormContainer>
                        <DeleteMessage>
                            <p>¿Estás seguro de que deseas eliminar el curso <strong>"{currentCourse?.nombre}"</strong>?</p>
                            <p style={{ color: '#64748b', fontSize: '14px', marginTop: '10px' }}>
                                Esta acción no se puede deshacer.
                            </p>
                        </DeleteMessage>
                    </FormContainer>
                    <ButtonGroup>
                        <SecondaryButton onClick={closeModals}>
                            <X size={16} />
                            Cancelar
                        </SecondaryButton>
                        <DangerButton onClick={confirmDelete}>
                            <Trash2 size={16} />
                            Eliminar
                        </DangerButton>
                    </ButtonGroup>
                </Modal>
            </Overlay>
        </MainContent>
    );
};

export default Grados;

// Styled Components con el estilo de Gestion.jsx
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

const CourseName = styled.span`
  font-weight: 600;
  color: #1e293b;
  font-size: 1rem;
`;

const CourseImageWrapper = styled.div`
  display: flex;
  justify-content: center;
`;

const CourseImage = styled.img`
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

const StatusBadge = styled.span`
  display: inline-block;
  padding: 0.4rem 0.9rem;
  border-radius: 20px;
  background: ${props => props.status === 'Activo' ? '#10b98115' : '#ef444415'};
  color: ${props => props.status === 'Activo' ? '#10b981' : '#ef4444'};
  font-weight: 600;
  font-size: 0.8rem;
  border: 2px solid ${props => props.status === 'Activo' ? '#10b981' : '#ef4444'};
  text-transform: uppercase;
  letter-spacing: 0.3px;
  transition: all 0.3s ease;

  &:hover {
    background: ${props => props.status === 'Activo' ? '#10b981' : '#ef4444'};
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

// Estilos del Modal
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
  transition: all 0.3s ease;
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

const DangerButton = styled(Button)`
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(239, 68, 68, 0.3);
  
  &:hover {
    background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%);
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(239, 68, 68, 0.4);
  }
  
  &:active {
    transform: translateY(0);
  }
`;

const DeleteMessage = styled.div`
  text-align: center;
  padding: 1rem 0;

  p {
    margin: 0;
    font-size: 1rem;
    color: #1e293b;
    line-height: 1.6;
  }

  strong {
    color: #ef4444;
    font-weight: 700;
  }
`;