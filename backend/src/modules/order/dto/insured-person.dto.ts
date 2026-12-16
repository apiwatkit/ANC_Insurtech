import {
  IsDateString,
  IsNotEmpty,
  IsString,
  Length,
  Matches,
} from 'class-validator';

export class InsuredPersonDto {
  @IsString()
  @Matches(/^\d{13}$/)
  nationalId!: string;

  @IsString()
  @IsNotEmpty()
  @Length(1, 100)
  firstName!: string;

  @IsString()
  @IsNotEmpty()
  @Length(1, 100)
  lastName!: string;

  @IsDateString()
  dateOfBirth!: string;
}
