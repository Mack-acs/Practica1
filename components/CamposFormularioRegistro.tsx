'use client';
import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import {
  FormGroup,
  Label,
  Input,
  FormFeedback,
  InputGroup,
  InputGroupText,
} from 'reactstrap';
import { RegistrationFormData, FormErrors } from '@/types/registro';

const labelStyle: React.CSSProperties = {
  color: '#6ee7b7',
  fontWeight: 600,
  marginBottom: '0.4rem',
  fontSize: '0.9rem',
  textTransform: 'uppercase',
  letterSpacing: '0.03em',
};

const fieldGroupStyle: React.CSSProperties = { marginBottom: '1.5rem' };
const checkLabelStyle: React.CSSProperties = { color: '#e2e8f0' };

interface CamposFormularioRegistroProps {
  formData: RegistrationFormData;
  errors: FormErrors;
  touched: Record<string, boolean>;
  today: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onGenderChange: (isMale: boolean) => void;
  onCheckboxChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  idPrefix?: string;
}

export default function CamposFormularioRegistro({
  formData,
  errors,
  touched,
  today,
  onChange,
  onGenderChange,
  onCheckboxChange,
  idPrefix = '',
}: CamposFormularioRegistroProps) {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const id = (name: string) => `${idPrefix}${name}`;

  return (
    <>
      <FormGroup style={fieldGroupStyle}>
        <Label for={id('firstName')} style={labelStyle}>Nombre</Label>
        <Input
          id={id('firstName')}
          name="firstName"
          type="text"
          value={formData.firstName}
          onChange={onChange}
          placeholder="Escribe tu nombre"
          valid={touched.firstName && !errors.firstName}
          invalid={touched.firstName && !!errors.firstName}
          className="registro-input"
        />
        <FormFeedback>{errors.firstName}</FormFeedback>
      </FormGroup>

      <FormGroup style={fieldGroupStyle}>
        <Label for={id('lastName')} style={labelStyle}>Apellido</Label>
        <Input
          id={id('lastName')}
          name="lastName"
          type="text"
          value={formData.lastName}
          onChange={onChange}
          placeholder="Escribe tu apellido"
          valid={touched.lastName && !errors.lastName}
          invalid={touched.lastName && !!errors.lastName}
          className="registro-input"
        />
        <FormFeedback>{errors.lastName}</FormFeedback>
      </FormGroup>

      <FormGroup style={fieldGroupStyle}>
        <Label for={id('email')} style={labelStyle}>Email</Label>
        <Input
          id={id('email')}
          name="email"
          type="email"
          value={formData.email}
          onChange={onChange}
          placeholder="correo@ejemplo.com"
          valid={touched.email && !errors.email}
          invalid={touched.email && !!errors.email}
          className="registro-input"
        />
        <FormFeedback>{errors.email}</FormFeedback>
      </FormGroup>

      <FormGroup style={fieldGroupStyle}>
        <Label for={id('password')} style={labelStyle}>Contraseña</Label>
        <InputGroup>
          <Input
            id={id('password')}
            name="password"
            type={showPassword ? 'text' : 'password'}
            value={formData.password}
            onChange={onChange}
            placeholder="••••••••"
            valid={touched.password && !errors.password}
            invalid={touched.password && !!errors.password}
            className="registro-input"
          />
          <InputGroupText
            onClick={() => setShowPassword((previous) => !previous)}
            style={{
              backgroundColor: '#1e293b',
              border: '1px solid #334155',
              color: '#94a3b8',
              cursor: 'pointer',
            }}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </InputGroupText>
        </InputGroup>
        <FormFeedback>{errors.password}</FormFeedback>
      </FormGroup>

      <FormGroup style={fieldGroupStyle}>
        <Label for={id('age')} style={labelStyle}>Edad</Label>
        <Input
          id={id('age')}
          name="age"
          type="number"
          value={formData.age === 0 ? '' : formData.age}
          onChange={onChange}
          onWheel={(e) => (e.target as HTMLInputElement).blur()}
          min={1}
          max={100}
          valid={touched.age && !errors.age}
          invalid={touched.age && !!errors.age}
          className="registro-input"
        />
        <FormFeedback>{errors.age}</FormFeedback>
      </FormGroup>

      <FormGroup tag="fieldset" style={fieldGroupStyle}>
        <legend style={{ ...labelStyle, fontSize: '0.95rem', border: 'none' }}>Género</legend>
        <FormGroup check style={{ marginBottom: '0.25rem' }}>
          <Input
            name={id('gender')}
            type="radio"
            checked={formData.isMale === true}
            onChange={() => onGenderChange(true)}
          />
          <Label check style={checkLabelStyle}>Masculino</Label>
        </FormGroup>
        <FormGroup check>
          <Input
            name={id('gender')}
            type="radio"
            checked={formData.isMale === false}
            onChange={() => onGenderChange(false)}
          />
          <Label check style={checkLabelStyle}>Femenino</Label>
        </FormGroup>
      </FormGroup>

      <FormGroup style={fieldGroupStyle}>
        <Label for={id('role')} style={labelStyle}>Rol</Label>
        <Input
          id={id('role')}
          name="role"
          type="select"
          value={formData.role}
          onChange={onChange}
          invalid={!!errors.role}
          className="registro-input"
        >
          <option value="">Selecciona un rol</option>
          <option value="admin">Administrador</option>
          <option value="user">Usuario</option>
          <option value="guest">Invitado</option>
        </Input>
        <FormFeedback>{errors.role}</FormFeedback>
      </FormGroup>

      <FormGroup check style={fieldGroupStyle}>
        <Input
          id={id('acceptsNotifications')}
          name="acceptsNotifications"
          type="checkbox"
          checked={formData.acceptsNotifications}
          onChange={onCheckboxChange}
        />
        <Label check for={id('acceptsNotifications')} style={checkLabelStyle}>
          Acepto recibir notificaciones
        </Label>
      </FormGroup>

      <FormGroup style={fieldGroupStyle}>
        <Label for={id('notes')} style={labelStyle}>Notas</Label>
        <Input
          id={id('notes')}
          name="notes"
          type="textarea"
          value={formData.notes}
          onChange={onChange}
          placeholder="Escribe alguna nota adicional"
          rows={3}
          className="registro-input"
        />
      </FormGroup>

      <FormGroup style={{ marginBottom: '2rem' }}>
        <Label for={id('registrationDate')} style={labelStyle}>Fecha de Registro</Label>
        <Input
          id={id('registrationDate')}
          name="registrationDate"
          type="date"
          value={formData.registrationDate}
          onChange={onChange}
          min={today}
          valid={touched.registrationDate && !errors.registrationDate}
          invalid={touched.registrationDate && !!errors.registrationDate}
          className="registro-input"
        />
        <FormFeedback>{errors.registrationDate}</FormFeedback>
      </FormGroup>
    </>
  );
}