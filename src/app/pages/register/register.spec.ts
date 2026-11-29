import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Register } from './register';

// Replica la configuración del formulario de registro para validar sus reglas.
const buildForm = (values: { name?: string; email?: string; password?: string; confirmPassword?: string }) =>
  new FormGroup(
    {
      name: new FormControl(values.name ?? '', Validators.required),
      email: new FormControl(values.email ?? '', [Validators.required, Validators.email]),
      password: new FormControl(values.password ?? '', Validators.required),
      confirmPassword: new FormControl(values.confirmPassword ?? '', Validators.required),
    },
    { validators: (g) => Register.prototype.passwordMatchValidator(g as FormGroup) },
  );

describe('Formulario de registro', () => {
  it('es válido con datos completos y contraseñas iguales', () => {
    const form = buildForm({ name: 'Ana', email: 'ana@upc.edu.pe', password: 'Secreta1', confirmPassword: 'Secreta1' });

    expect(form.valid).toBe(true);
  });

  it('marca error cuando las contraseñas no coinciden', () => {
    const form = buildForm({ name: 'Ana', email: 'ana@upc.edu.pe', password: 'Secreta1', confirmPassword: 'Otra' });

    expect(form.hasError('mismatch')).toBe(true);
    expect(form.valid).toBe(false);
  });

  it('es inválido si faltan campos obligatorios', () => {
    const form = buildForm({ email: 'ana@upc.edu.pe' });

    expect(form.valid).toBe(false);
    expect(form.get('name')?.hasError('required')).toBe(true);
  });

  it('rechaza un correo con formato inválido', () => {
    const form = buildForm({ name: 'Ana', email: 'correo-invalido', password: 'x', confirmPassword: 'x' });

    expect(form.get('email')?.hasError('email')).toBe(true);
  });
});
