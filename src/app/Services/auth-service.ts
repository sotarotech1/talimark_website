import { effect, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private currentUserSignal = signal<any | null>(this.getUserFromStorage());

  readonly currentUser = this.currentUserSignal.asReadonly();

  constructor() {
    effect(() => {
      const user = this.currentUserSignal();
      if (user) {
        localStorage.setItem('user_session', JSON.stringify(user))
      } else {
        localStorage.removeItem('user_session')
      }
    })
  }

  login(userData: any) {
    this.currentUserSignal.set(userData);
  }

  logout() {
    this.currentUserSignal.set(null);
  }


  private getUserFromStorage(): any | null {
    const storedUser = localStorage.getItem('user_session');
    return storedUser ? JSON.parse(storedUser) : null;
  }

}
