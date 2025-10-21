import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
    private users = 
          [
            { id: 1, name: "Alice Johnson", email: "alice.johnson@example.com", role: "admin" },
            { id: 2, name: "Bob Smith", email: "bob.smith@example.com", role: "intern" },
            { id: 3, name: "Charlie Brown", email: "charlie.brown@example.com", role: "admin" },
            { id: 4, name: "Diana Prince", email: "diana.prince@example.com", role: "intern" },
            { id: 5, name: "Ethan Hunt", email: "ethan.hunt@example.com", role: "admin" },
        ];

    findAll(role?:'intern'|'admin'){
        
        if(role){
            if(['intern','admin'].includes(role)){
                return this.users.filter((user)=>user.role===role);
            }
            else throw new NotFoundException('Role is unidentified');
        }
        return this.users;
    }
    findOne(id:number){
        const user = this.users.find((user)=>user.id===id);
        if(!user) throw new NotFoundException('User not found');
        return this.users.find((user)=>user.id===id);
    }
    create(createUserDto :CreateUserDto){
        const newUser = {id:this.users.length+1,...createUserDto};
        this.users.push(newUser);
        return newUser;
    }
    update(id,updatedUserDto:UpdateUserDto){
        this.users = this.users.map((user)=>
            user.id===id ? {...user,...updatedUserDto} : user
        );
        return this.findOne(id);
    }
    delete(id:number){
        const user = this.findOne(id);
        this.users = this.users.filter((user)=>user.id!==id);
        return user;
    }
}
