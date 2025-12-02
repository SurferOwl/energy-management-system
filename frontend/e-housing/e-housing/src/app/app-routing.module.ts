import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {LoginComponent} from "./pages/login/login.component";
import {ClientComponent} from "./pages/client/client.component";
import {AdminComponent} from "./pages/admin/admin.component";
import {ChatComponent} from "./pages/chat/chat.component";

const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'client', component: ClientComponent },
  { path: 'admin', component: AdminComponent },
  { path: 'chat', component: ChatComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
