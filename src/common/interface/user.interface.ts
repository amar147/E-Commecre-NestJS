import { GenderEnum } from '../enum/gender.enum.js'
import { ProviderEnum } from '../enum/provider.enum.js'
import {RoleEnum} from '../enum/role.enum.js'
import { StatusEnum } from '../enum/status.enum.js'
export interface IUser{
    firstName: string
    lastName: string
    username?:string
    email:string
    password :string
    phone?:string
    image?:string

    role:RoleEnum
    status:StatusEnum
    gender: GenderEnum
    provider:ProviderEnum
    
    DOB?:Date
    confirmEmail:Date
    changeCredenialsTime?:Date
    changeStatusAt?:Date
    createdAt?:Date
    updatedAt?:Date
}