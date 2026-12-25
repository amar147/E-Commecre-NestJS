import { ArgumentMetadata, PipeTransform } from "@nestjs/common";

export class CValidationPipe implements PipeTransform{
        async transform(value: any, { metatype }: ArgumentMetadata) {
        return value;
        }

}