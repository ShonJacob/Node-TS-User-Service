import {
  IsEmail,
  IsNotEmpty,
  Length,
  IsEnum,
  MaxLength,
  Matches,
} from "class-validator";
import { RoleName } from "../enums/RoleName";

export class CreateUserDto {
  @IsNotEmpty({ message: "First name is required" })
  @Length(2, 50, { message: "First name must be between 2 and 50 characters" })
  firstName!: string;

  @IsNotEmpty({ message: "Last name is required" })
  @Length(2, 50, { message: "Last name must be between 2 and 50 characters" })
  lastName!: string;

  @IsNotEmpty({ message: "Email is required" })
  @IsEmail({}, { message: "Email must be valid" })
  @MaxLength(100, { message: "Email cannot exceed 100 characters" })
  email!: string;

  @IsNotEmpty({ message: "Password is required" })
  @Length(6, 20, { message: "Password must be between 6 and 20 characters" })
  password!: string;

  @IsNotEmpty({ message: "Phone number is required" })
  @Length(7, 15, { message: "Phone number must be between 7 and 15 digits" })
  phoneNumber!: string;

  // @IsNotEmpty({ message: "Role is required" })
  // @IsEnum(RoleName, { message: "Role must be either ADMIN or USER" })
  // role!: RoleName;

  @IsNotEmpty({ message: "Emirates ID is required" })
  @Length(15, 15, {
    message: "EID must be 15 characters",
  })
  @Matches(/^784\d{12}$/, {
    message:
      "EID must start with 784 and contain only digits (784XXXXXXXXXXXX)",
  })
  eid!: string;
}
