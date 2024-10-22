import { Table, Model, Column, DataType } from 'sequelize-typescript';

@Table({
    timestamps: false,
    tableName: 'users',
})

export class User extends Model {
    @Column({
        type: DataType.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    })
    id: number;
https://dev.to/franciscomendes10866/how-to-use-sequelize-orm-with-typescript-3no
    @Column({
        type: DataType.STRING,
    })
    voornaam: string;

    @Column({
        type: DataType.STRING,
    })
    achternaam: string;

    @Column({
        type: DataType.STRING,
    })
    email: string;

    @Column({
        type: DataType.STRING,
    })
    password: string;

    @Column({
        type: DataType.DATE,
    })
    geboortedatum: Date;
}
