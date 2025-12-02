import { Component, OnInit } from '@angular/core';
import { UserService } from '../../../service/user/user.service';
import { DeviceService } from '../../../service/device/device.service';
import { Device } from '../../entities/device';
import {AuthService} from "../../../service/auth/auth.service";

type UIUser = {
  id: number,
  firstName: string,
  lastName: string,
  username: string,
  role: "admin" | "client",
}

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss'],
})

export class AdminComponent implements OnInit {
  users: UIUser[] = [];
  devices: Device[] = [];
  usersDevices: Map<number, string> = new Map();

  newUser: any = {
    firstName: '',
    lastName: '',
    username: '',
    password: '',
    role: ''
  };

  newDevice: Partial<Device> = {};

  selectedUser: any = null;
  selectedDevice: any = null;

  constructor(
    private userService: UserService,
    private deviceService: DeviceService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadUsers();
    this.loadDevices();
  }

  private loadUsers() {
    this.userService.getAll().subscribe(
      (users) => {
        this.authService.getAll().subscribe(
          (auth) => {

            this.users = users.map(u => {
              const a = auth.find(x => x.id === u.id);
              return {
                id: u.id!,
                firstName: u.firstName,
                lastName: u.lastName,
                username: a?.username ?? '',
                role: a?.role ?? 'client',
              };
            });
          },
          (err) => console.error(err)
        );
      },
      (err) => console.error(err)
    );
  }

  private loadDevices() {
    this.deviceService.getAll().subscribe(
      (devices) => {
        this.devices = devices;
        this.updateUsersDevices();
      },
      (err) => console.error(err)
    );
  }

  getUsersDevices(id: number): string {
    return this.usersDevices.get(id) || 'None';
  }

  private updateUsersDevices(): void {
    this.usersDevices.clear();
    for (const d of this.devices) {
      const userId = (d as any).userId;
      if (!userId) continue;

      const existing = this.usersDevices.get(userId) || '';
      const newValue = existing ? `${existing}, ${d.name}` : d.name;
      this.usersDevices.set(userId, newValue);
    }
  }

  addUser() {
    const { firstName, lastName, username, password } = this.newUser;

    if (!firstName || !lastName || !username || !password) {
      alert('Please fill in all required fields!');
      return;
    }

    this.authService.createAuth(this.newUser).subscribe(
      (user: any) => {

            const combined = {
              id: user.id,
              firstName: this.newUser.firstName,
              lastName: this.newUser.lastName,
              username: this.newUser.username,
              role: this.newUser.role
            }

            this.users.push(combined);

            this.newUser = {
              firstName: '',
              lastName: '',
              username: '',
              password: '',
              role: 'client'
            }
          },
          (err) => {
            console.error(err);
            alert('Failed to add auth for user!');
          }
        )
  }

  editUser(user: any) {
    this.selectedUser = {
      ...user
    };
  }

  updateUser() {
    if (!this.selectedUser) return;

    const { id, firstName, lastName, username, role } = this.selectedUser;

    if (!firstName || !lastName || !username) {
      alert('Please fill in all required fields!');
      return;
    }

    const userPayload = { firstName, lastName };
    const authPayload = { username, role };

    this.userService.updateUser(userPayload, id).subscribe(
      (updatedUser: any) => {

        this.authService.updateAuth(authPayload, id).subscribe(
          (updatedAuth: any) => {

            const updatedUi: UIUser = {
              id,
              firstName: updatedUser.firstName,
              lastName: updatedUser.lastName,
              username: updatedAuth.username,
              role: updatedAuth.role,
            };

            const idx = this.users.findIndex(u => u.id === id);
            if (idx !== -1) this.users[idx] = updatedUi;

            alert('User updated successfully!');
            this.selectedUser = null;
          },
          (err) => {
            alert('Failed to update user auth!');
            const userPayload = { firstName: this.selectedUser.firstName, lastName: this.selectedUser.lastName };

            this.userService.updateUser(userPayload, id).subscribe(
              () =>  { console.error("Rollback..." )},
              (err) => { console.error("Failed to rollback..."); })
          }
        );
      },
      (err) => { console.error(err); alert('Failed to update user!'); }
    );
  }

  removeUser(id: number) {
    if (!confirm('Are you sure you want to delete this user?')) return;

    this.authService.deleteAuth(id).subscribe(
      () => {
        alert('User deleted successfully!');
        this.users = this.users.filter((u) => u.id !== id);
        this.devices = this.devices.filter((d) => d.userId !== id);
        this.updateUsersDevices();
      },
      (err) => {
        console.error(err);
        alert('Failed to delete user!');
      }
    );
  }

  addDevice() {
    const { name, maxConsumption, userId } = this.newDevice;
    if (!name || !maxConsumption) {
      alert('Please fill in all required fields!');
      return;
    }

    const payload = {
      name,
      maxConsumption,
      userId: userId || undefined,
    };

    this.deviceService.createDevice(payload).subscribe(
      (device) => {
        this.devices.push(device);
        alert('Device added successfully!');
        this.newDevice = {};
        this.updateUsersDevices();
      },
      (err) => {
        console.error(err);
        alert('Failed to add device!');
      }
    );
  }

  editDevice(device: Device) {
    this.selectedDevice = { ...device };
  }

  updateDevice() {
    if (!this.selectedDevice) return;

    this.deviceService
      .updateDevice(this.selectedDevice, this.selectedDevice.id!)
      .subscribe(
        (updatedDevice) => {
          alert('Device updated successfully!');
          const index = this.devices.findIndex(
            (d) => d.id === this.selectedDevice!.id
          );
          if (index !== -1) this.devices[index] = updatedDevice;
          this.updateUsersDevices();
          this.selectedDevice = null;
        },
        (err) => {
          console.error(err);
          alert('Failed to update device!');
        }
      );
  }

  removeDevice(id: number) {
    if (!confirm('Are you sure you want to delete this device?')) return;

    this.deviceService.deleteDevice(id).subscribe(
      () => {
        alert('Device deleted successfully!');
        this.devices = this.devices.filter((d) => d.id !== id);
        this.updateUsersDevices();
      },
      (err) => {
        console.error(err);
        alert('Failed to delete device!');
      }
    );
  }

  getOwnerName(device: Device): string {
    const owner = this.users.find(u => u.id === device.userId);
    return owner ? owner.username : 'Unassigned';
  }

}
