import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { authGuard } from './auth.guard';
import { AuthService } from '../services/auth';

describe('authGuard', () => {
  const navigate = vi.fn();

  const runGuard = (currentUser: unknown) => {
    TestBed.configureTestingModule({
      providers: [
        { provide: AuthService, useValue: { currentUser } },
        { provide: Router, useValue: { navigate } },
      ],
    });
    return TestBed.runInInjectionContext(() => authGuard({} as any, {} as any));
  };

  beforeEach(() => {
    navigate.mockReset();
    TestBed.resetTestingModule();
  });

  it('permite el acceso cuando hay un usuario autenticado', () => {
    const result = runGuard({ id: 'user-1', email: 'estudiante@upc.edu.pe' });

    expect(result).toBe(true);
    expect(navigate).not.toHaveBeenCalled();
  });

  it('redirige a /login cuando no hay sesión', () => {
    const result = runGuard(null);

    expect(result).toBe(false);
    expect(navigate).toHaveBeenCalledWith(['/login']);
  });
});
