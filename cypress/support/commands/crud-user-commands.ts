import { ICreateUserRequest } from "../apis/payload/create-user"
import { ICreateUserResponse } from "../apis/response/create-user"
import { IListUsersResponse } from "../apis/response/list-user"
import { HttpMethod } from "../enums/http"

declare global {
  namespace Cypress {
    interface Chainable {
      createUser(url: string, body: ICreateUserRequest, headers?: Record<string, string>): Chainable<Response<ICreateUserResponse>>
      listUsers(url: string, headers?: Record<string, string>): Chainable<Response<IListUsersResponse>>

    }
  }
}

Cypress.Commands.add(
  'createUser',
  (url: string, body: ICreateUserRequest, headers?: Record<string, string>) => {
    return cy.request<ICreateUserResponse>({
      method: HttpMethod.POST,
      url,
      body,
      headers,
      failOnStatusCode: false,
    })
  }
)

Cypress.Commands.add(
  'listUsers',
  (url: string, headers?: Record<string, string>) => {
    return cy.request<IListUsersResponse>({
      method: HttpMethod.GET,
      url,
      headers,
      failOnStatusCode: false,
    })
  }
)