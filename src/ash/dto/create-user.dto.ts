import { MinLength } from "class-validator";

export class CreateUserDto {
    @MinLength(2)
    name: string;
    Pokemon: string;
    id: number;
}
