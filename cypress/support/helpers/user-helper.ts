import { ICreateUserRequest } from "../apis/payload/create-user"
import { ILoginRequest } from "../apis/payload/login"
import { HeaderKey, HeaderValues } from "../enums/http"
import { UserCredentials, CreateUser } from "../enums/user_info"

const baseUrl = Cypress.config().baseUrl

const URLs = {
  listUsers: `${baseUrl}/users`,
  login: `${baseUrl}/login`,
  createUser: `${baseUrl}/users`,
  pageQuery: '?page',
}

const headers: Record<string, string> = {
  [HeaderKey.X_API_KEY]: String(HeaderValues.X_API_KEY),
  [HeaderKey.CONTENT_TYPE]: String(HeaderValues.CONTENT_TYPE)
}

export class UserHelper {

  static login(body?: ILoginRequest) {
    const payload: ILoginRequest = body ?? {
      email: UserCredentials.EMAIL,
      password: UserCredentials.PASSWORD,
    }

    return cy.login(URLs.login, payload, headers)
  }

  static createUser(body?: ICreateUserRequest) {
    const payload: ICreateUserRequest = body ?? {
      name: String(CreateUser.NAME),
      job: String(CreateUser.JOB),
    }

    return cy.createUser(URLs.createUser, payload, headers)
  }

  static listUsers(page: number, headers?: Record<string, string>) {
    const url = `${URLs.listUsers}?page=${page}`
    return cy.listUsers(url, headers)
  }
}
