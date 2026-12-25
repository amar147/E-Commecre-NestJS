import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { IUser } from "../../common/interface/user.interface.js";
import { User } from "../../model/user.model.js";

@Injectable()
export class AuthService{
    constructor(@InjectModel(User.name) private readonly UserModel:Model<IUser>){}

    async login({data}:any){
        const acc = await this.UserModel.create({
            
        })
        return acc

    }
}