import { UsersService } from './user.service';
export declare class UsersController {
    private readonly userService;
    constructor(userService: UsersService);
    getUser(): Promise<import("../user.entity").User | null>;
    addUser(body: {
        firstName: string;
        lastName: string;
        isActive: boolean;
    }): Promise<any>;
}
