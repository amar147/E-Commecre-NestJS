import { Controller, Post, Req } from "@nestjs/common";
import { AuthService } from "./auth.servcie.js";
import type { Request } from "express";

@Controller('auth')
export class AuthController{
    constructor(private readonly authService:AuthService){}


    @Post('/login')
    login(@Req() req:Request ){
        return {message: 'hello'}

    }

}