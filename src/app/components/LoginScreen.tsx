import { useState } from 'react';
import { Input, Button, Form } from 'antd';
import { EyeInvisibleOutlined, EyeOutlined } from '@ant-design/icons';
import { AbstractBackground } from './AbstractBackground';

interface LoginScreenProps {
  onLogin: (email: string, password: string) => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [form] = Form.useForm();
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (values: { email: string; password: string }) => {
    onLogin(values.email, values.password);
  };

  return (
    <>
      <style>
        {`
          .login-form-dark .ant-input::placeholder,
          .login-form-dark .ant-input-password input::placeholder {
            color: rgba(156, 163, 175, 0.6) !important;
          }
          
          .login-form-dark .ant-input:hover,
          .login-form-dark .ant-input-password:hover,
          .login-form-dark .ant-input-affix-wrapper:hover {
            background-color: rgba(30, 41, 59, 0.7) !important;
            border-color: rgba(13, 89, 89, 0.8) !important;
          }
          
          .login-form-dark .ant-input:focus,
          .login-form-dark .ant-input-password:focus,
          .login-form-dark .ant-input-affix-wrapper-focused {
            background-color: rgba(30, 41, 59, 0.7) !important;
            border-color: #0d5959 !important;
            box-shadow: 0 0 0 2px rgba(13, 89, 89, 0.2) !important;
          }
          
          .login-form-dark .ant-input-affix-wrapper {
            background-color: rgba(30, 41, 59, 0.6) !important;
            border-color: rgba(255, 255, 255, 0.2) !important;
          }
          
          .login-form-dark .ant-input-affix-wrapper input {
            background-color: transparent !important;
            color: #ffffff !important;
          }
          
          .login-form-dark .ant-form-item-explain-error {
            color: #fca5a5 !important;
          }
        `}
      </style>
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0a0f1e',
        overflow: 'hidden',
      }}>
        {/* Fondo abstracto con SVG */}
        <AbstractBackground />

      {/* Card de Login */}
      <div style={{
        position: 'relative',
        zIndex: 1,
        width: '100%',
        maxWidth: '420px',
        margin: '0 20px',
        padding: '48px 40px',
        backgroundColor: 'rgba(15, 23, 42, 0.85)',
        borderRadius: '16px',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.4), 0 0 1px rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(20px)',
      }}>
        {/* Título */}
        <h1 style={{
          fontSize: '32px',
          fontWeight: 700,
          color: '#ffffff',
          marginBottom: '32px',
          textAlign: 'left',
        }}>
          Iniciar sesión
        </h1>

        {/* Formulario */}
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          requiredMark={false}
          className="login-form-dark"
        >
          {/* Campo Email */}
          <Form.Item
            label={<span style={{ fontSize: '14px', fontWeight: 500, color: '#e5e7eb' }}>Correo electrónico</span>}
            name="email"
            rules={[
              { required: true, message: 'Por favor ingrese su correo electrónico' },
              { type: 'email', message: 'Por favor ingrese un correo válido' },
            ]}
            style={{ marginBottom: '24px' }}
          >
            <Input
              placeholder="Ingrese su correo electrónico"
              size="large"
              style={{
                borderRadius: '8px',
                fontSize: '15px',
                backgroundColor: 'rgba(30, 41, 59, 0.6)',
                borderColor: 'rgba(255, 255, 255, 0.2)',
                color: '#ffffff',
              }}
            />
          </Form.Item>

          {/* Campo Contraseña */}
          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', paddingBottom: 8 }}>
                <span style={{ fontSize: '14px', fontWeight: 500, color: '#e5e7eb' }}>Contraseña</span>
                <a
                  href="#"
                  style={{
                    fontSize: '13px',
                    color: '#5eead4',
                    fontWeight: 500,
                    textDecoration: 'none',
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    // Aquí puedes agregar lógica para recuperar contraseña
                    console.log('Recuperar contraseña');
                  }}
                >
                  ¿Olvidaste tu contraseña?
                </a>
              </div>
          <Form.Item
            name="password"
            rules={[
              { required: true, message: 'Por favor ingrese su contraseña' },
            ]}
            style={{ marginBottom: '32px' }}
          >
            <Input.Password
              placeholder="Ingrese su contraseña"
              size="large"
              iconRender={(visible) =>
                visible ? <EyeOutlined style={{ color: '#9ca3af' }} /> : <EyeInvisibleOutlined style={{ color: '#9ca3af' }} />
              }
              style={{
                borderRadius: '8px',
                fontSize: '15px',
                backgroundColor: 'rgba(30, 41, 59, 0.6)',
                borderColor: 'rgba(255, 255, 255, 0.2)',
                color: '#ffffff',
              }}
            />
          </Form.Item>

          {/* Botón de Login */}
          <Form.Item style={{ marginBottom: 0 }}>
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              block
              style={{
                height: '48px',
                fontSize: '16px',
                fontWeight: 600,
                borderRadius: '8px',
                backgroundColor: '#0d4d4d',
                borderColor: '#0d4d4d',
                boxShadow: '0 2px 8px rgba(13, 77, 77, 0.2)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#0d5959';
                e.currentTarget.style.borderColor = '#0d5959';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#0d4d4d';
                e.currentTarget.style.borderColor = '#0d4d4d';
              }}
            >
              Iniciar sesión
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
    </>
  );
}
