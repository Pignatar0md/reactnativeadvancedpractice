export interface UserAddress {
  street: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  address: UserAddress;
}

export interface UpdateUserDto {
  email: string;
  address: UserAddress;
}