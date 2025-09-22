import { StatusCode, ResponseKey } from "../../support/enums/http";
import { UserHelper } from "../../support/helpers/user-helper";

describe("Login API Test Cases ", () => {


    it('Should login successfully and return a valid token', () => {
        UserHelper.login().then((response) => {
            expect(response.status).to.eq(StatusCode.OK);
            expect(response.body).to.have.property(ResponseKey.TOKEN).and.to.be.a("string");
            expect(response.body.token).to.not.be.empty;
        });
    })

   

});
