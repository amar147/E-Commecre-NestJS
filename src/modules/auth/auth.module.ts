import { Module } from "@nestjs/common";
import { AuthController } from "./auth.controller.js";
import { AuthService } from "./auth.servcie.js";
import {  UserModel } from "../../model/user.model.js";


@Module({
    imports:[
        UserModel
    ],
    controllers:[AuthController],
    providers:[AuthService],
    exports:[UserModel],
})

export class AuthModule{}