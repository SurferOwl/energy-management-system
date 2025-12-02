export class Device {
  id: number | undefined;
  userId: number;
  name: string;
  maxConsumption: number;
  currentConsumption: number;
  createdAt?: Date;
  updatedAt?: Date;


  constructor(userId: number, name: string, maxConsumption: number, currentConsumption: number, createdAt?: Date, updatedAt?: Date, id?: number,) {
    this.id = id;
    this.userId = userId;
    this.name = name;
    this.maxConsumption = maxConsumption;
    this.currentConsumption = currentConsumption;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}
