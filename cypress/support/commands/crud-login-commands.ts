import { ILoginRequest } from "../apis/payload/login"
import { ILoginResponse } from "../apis/response/login"
import { HttpMethod } from "../enums/http"

declare global {
  namespace Cypress {
    interface Chainable {
      login(url: string, body: ILoginRequest,  headers?: Record<string, string>): Chainable<Response<ILoginResponse>>

    }
  }
}

Cypress.Commands.add('login', (url: string, body: ILoginRequest,  headers?: Record<string, string>) => {
  return cy.request<ILoginResponse>({
      method: HttpMethod.POST,
      url,
      body,
      headers,
      failOnStatusCode: false,
    })
})