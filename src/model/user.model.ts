import { MongooseModule, Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { IUser } from '../common/interface/user.interface.js';
import { ProviderEnum } from '../common/enum/provider.enum.js';
import { RoleEnum } from '../common/enum/role.enum.js';
import { StatusEnum } from '../common/enum/status.enum.js';
import { GenderEnum } from '../common/enum/gender.enum.js';
;

    @Schema({ timestamps: true })
    export class User implements IUser {
    @Prop({ type: String, required: true, trim: true })
    firstName: string;

    @Prop({ type: String, required: true, trim: true })
    lastName: string;

    @Prop({ type: String, trim: true })
    username?: string;

    @Prop({ type: String, required: true, unique: true, lowercase: true })
    email: string;

    @Prop({
        type: String,
        required: function (this: User) {
        return this.provider === ProviderEnum.SYSTEM;
        },
        select: false,
    })
    password: string;

    @Prop({ type: String })
    phone?: string;

    @Prop({ type: String })
    image?: string;

    @Prop({ type: String, enum: RoleEnum, default: RoleEnum.USER })
    role: RoleEnum;

    @Prop({ type: String, enum: StatusEnum, default: StatusEnum.ACTIVE })
    status: StatusEnum;

    @Prop({ type: String, enum: GenderEnum })
    gender: GenderEnum;

    @Prop({ type: String, enum: ProviderEnum, default: ProviderEnum.SYSTEM })
    provider: ProviderEnum;

    @Prop({ type: Date })
    DOB?: Date;

    @Prop({ type: Date })
    confirmEmail: Date;

    @Prop({ type: Date })
    changeCredenialsTime?: Date;

    @Prop({ type: Date })
    changeStatusAt?: Date;
    }

export const UserSchema = SchemaFactory.createForClass(User);
export const UserModel = MongooseModule.forFeature([{name :User.name , schema:UserSchema}])