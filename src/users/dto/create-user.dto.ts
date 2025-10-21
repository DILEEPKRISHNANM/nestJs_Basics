import {IsEmail,IsEnum,IsNotEmpty, IsString} from 'class-validator'
export class CreateUserDto {
    @IsNotEmpty()
    @IsString()
    name:string

    
    @IsEmail()
    email:string

    @IsEnum(['intern','admin'],{
        message:"role must be either intern or admin"
    })
    role:'intern'|'admin'
}