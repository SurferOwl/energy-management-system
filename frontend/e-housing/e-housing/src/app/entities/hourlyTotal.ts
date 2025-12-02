export class HourlyTotal {
  id: number | undefined;
  deviceId: number;
  userId: number;
  hourStart: Date;
  totalW: number;
  createdAt?: Date;
  updatedAt?: Date;

  constructor(
    id: number | undefined,
    deviceId: number,
    userId: number,
    hourStart: Date,
    totalW: number,
    createdAt?: Date,
    updatedAt?: Date
  ) {
    this.id = id;
    this.deviceId = deviceId;
    this.userId = userId;
    this.hourStart = hourStart;
    this.totalW = totalW;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}
