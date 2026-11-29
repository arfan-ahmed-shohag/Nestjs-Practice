import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsString } from "class-validator";

export class SpecificationDto {
    @ApiProperty({ description: 'Processor of the product', example: 'A15 Bionic' })
    @IsOptional()
    @IsString()
    processor?: string;
    @ApiProperty({ description: 'RAM of the product', example: '6GB' })
    @IsOptional()
    @IsString()
    ram?: string;
    @ApiProperty({ description: 'Storage of the product', example: '128GB' })
    @IsOptional()
    @IsString()
    storage?: string;
    @ApiProperty({ description: 'Display of the product', example: '6.1-inch Super Retina XDR' })
    @IsOptional()
    @IsString()
    display?: string;
    @ApiProperty({ description: 'Battery of the product', example: 'Up to 17 hours' })
    @IsOptional()
    @IsString()
    battery?: string;
    @ApiProperty({ description: 'Weight of the product', example: '174g' })
    @IsOptional()
    @IsString()
    weight?: string;
    @ApiProperty({ description: 'Camera of the product', example: '12MP Dual Camera' })
    @IsOptional()
    @IsString()
    camera?: string;
    @ApiProperty({ description: 'Type of the product', example: 'Over-ear' })
    @IsOptional()
    @IsString()
    type?: string;
    @ApiProperty({ description: 'Connectivity of the product', example: 'Bluetooth 5.0' })
    @IsOptional()
    @IsString()
    connectivity?: string;
}
