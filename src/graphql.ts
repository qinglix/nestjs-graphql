
/*
 * -------------------------------------------------------
 * THIS FILE WAS AUTOMATICALLY GENERATED (DO NOT MODIFY)
 * -------------------------------------------------------
 */

/* tslint:disable */
/* eslint-disable */

export class CreateSongInput {
    title: string;
}

export class UpdateSongInput {
    title?: Nullable<string>;
}

export class CreateUserInput {
    name: string;
    email: string;
    password: string;
}

export class UpdateUserInput {
    name?: Nullable<string>;
    email?: Nullable<string>;
    password?: Nullable<string>;
}

export class Auth {
    email?: Nullable<string>;
    password?: Nullable<string>;
}

export class Song {
    id: string;
    title?: Nullable<string>;
}

export abstract class IQuery {
    abstract songs(): Song[] | Promise<Song[]>;

    abstract song(id: string): Song | Promise<Song>;

    abstract users(): Nullable<User>[] | Promise<Nullable<User>[]>;

    abstract user(id: string): User | Promise<User>;
}

export abstract class IMutation {
    abstract createSong(createSongInput: CreateSongInput): Song | Promise<Song>;

    abstract updateSong(id: string, updateSongInput: UpdateSongInput): UpdateResult | Promise<UpdateResult>;

    abstract removeSong(id: string): DeleteResult | Promise<DeleteResult>;

    abstract createUser(createUserInput: CreateUserInput): User | Promise<User>;

    abstract updateUser(id: string, updateUserInput: UpdateUserInput): UpdateResult | Promise<UpdateResult>;

    abstract removeUser(id: string): DeleteResult | Promise<DeleteResult>;
}

export class UpdateResult {
    affected: number;
}

export class DeleteResult {
    affected: number;
}

export class User {
    id: string;
    name?: Nullable<string>;
    email?: Nullable<string>;
    password?: Nullable<string>;
}

type Nullable<T> = T | null;
