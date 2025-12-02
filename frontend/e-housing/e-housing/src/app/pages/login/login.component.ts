import { Component } from '@angular/core';
import {AuthService} from "../../../service/auth/auth.service";
import {Router} from "@angular/router";
import {UserService} from "../../../service/user/user.service";
import { GeneratorService } from 'src/service/generator/generator.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  username = '';
  password = '';

  constructor(private authService: AuthService,
              private userService: UserService,
              private router: Router,
              private generatorService: GeneratorService) {
  }

  onLogin() {
    this.authService.login(this.username, this.password).subscribe({
      next: (auth) => {
        if ((auth as any).auth.role.toLowerCase() === 'admin') {
          this.userService.getUserById((auth as any).auth.id).subscribe(
            (user: any) => {
              this.userService.setCurrentUser(user);
              this.userService.setRole((auth as any).auth.role.toLowerCase());
              this.generatorService.simulate(user.id).subscribe();
              this.router.navigate(['/admin']);
            }
          )
        } else if ((auth as any).auth.role.toLowerCase() === 'client') {

          this.userService.getUserById((auth as any).auth.id).subscribe(
            (user: any) => {
              this.userService.setCurrentUser(user);
              this.userService.setRole((auth as any).auth.role.toLowerCase());
              this.generatorService.simulate(user.id).subscribe();
              this.router.navigate(['/client']);
            }
          )
        } else {
          alert('This auth is unauthorized.');
        }
      },
      error: (err) => {
        console.error('Login error:', err);
        alert('Something went wrong!');
      }
    });
  }
}
