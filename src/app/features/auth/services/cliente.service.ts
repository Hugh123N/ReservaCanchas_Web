import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseService } from '@base/services/base.service';
import { ResponseDto } from '@base/models/api/response.dto';
import { CreateClienteRegistroModel } from '../models/create-cliente-registro.model';
import { GetClienteModel } from '../models/get-cliente.model';
import { UpdateClienteModel } from '../models/update-cliente.model';

@Injectable({ providedIn: 'root' })
export class ClienteService extends BaseService {
  constructor(http: HttpClient) {
    super(http, '/Cliente');
  }

  create(body: CreateClienteRegistroModel): Observable<ResponseDto<GetClienteModel>> {
    return this.postRequest<CreateClienteRegistroModel, ResponseDto<GetClienteModel>>('', body);
  }

  get(idCliente: number): Observable<ResponseDto<GetClienteModel>> {
    return this.getRequest<ResponseDto<GetClienteModel>>(`/${idCliente}`);
  }

  update(body: UpdateClienteModel): Observable<ResponseDto<GetClienteModel>> {
    return this.putRequest<UpdateClienteModel, ResponseDto<GetClienteModel>>('', body);
  }
}
