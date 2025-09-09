export class UserResponseDTO {
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  roles: string[];
  eid: string;

  constructor(
    userId: number,
    firstName: string,
    lastName: string,
    email: string,
    phoneNumber: string,
    roles: string[],
    eid: string
  ) {
    this.userId = userId;
    this.firstName = firstName;
    this.lastName = lastName;
    this.email = email;
    this.phoneNumber = phoneNumber;
    this.roles = roles;
    this.eid = eid;
  }
}
