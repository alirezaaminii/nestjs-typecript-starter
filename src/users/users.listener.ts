import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';

@Injectable()
export class UsersListener {
  @OnEvent('user.create')
  handleUserCreated(user: any) {
    console.log('user created', user);
  }
}
