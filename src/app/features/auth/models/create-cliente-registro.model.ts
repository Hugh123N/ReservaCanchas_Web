import { CreateUserModel } from './create-user.model';

export class CreateClienteRegistroModel extends CreateUserModel {
  tipoDoc: string = 'DNI';
  nroDoc?: string | null = null;
}
