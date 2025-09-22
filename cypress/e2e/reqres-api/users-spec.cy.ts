import { StatusCode, ResponseKey } from "../../support/enums/http";
import { CreateUser, UserProfile } from "../../support/enums/user_info";
import { CommonHelper } from "../../support/helpers/common-helper";
import { UserHelper } from "../../support/helpers/user-helper";

describe("Users API Test Cases ", () => {

    it('Should create a new user successfully', () => {
        UserHelper.createUser().then((response) => {
            expect(response.status).to.eq(StatusCode.CREATED);
            expect(response.body).to.have.property(ResponseKey.NAME, CreateUser.NAME);
            expect(response.body).to.have.property(ResponseKey.JOB, CreateUser.JOB);
            expect(response.body).to.have.property(ResponseKey.ID).not.to.be.empty;
            expect(response.body).to.have.property(ResponseKey.CREATED_AT).not.to.be.empty;
        });
    })

    it('Should list all users from page 2 and validate response', () => {
        UserHelper.listUsers(2).then((response) => {
            CommonHelper.logResponseStatus(response)
            CommonHelper.logResponseHeaders(response)
            CommonHelper.logResponseBody(response)

            expect(response.status).to.eq(StatusCode.OK)
            expect(response.body).to.have.property(ResponseKey.PAGE, 2)
            expect(response.body).to.have.property(ResponseKey.DATA)
            expect(response.body.data).to.be.an(ResponseKey.ARRAY)
            expect(response.body.data.length).to.be.greaterThan(0);
            expect(response.body.data[0]).to.have.keys(ResponseKey.ID, ResponseKey.EMAIL, ResponseKey.FIRST_NAME, ResponseKey.LAST_NAME, ResponseKey.AVATAR)
            expect(response.body.data[0]).to.deep.equal({
                id: UserProfile.ID,
                email: UserProfile.EMAIL,
                first_name: UserProfile.FIRST_NAME,
                last_name: UserProfile.LAST_NAME,
                avatar: UserProfile.AVATAR
            })

            CommonHelper.logResponseFirstBody(response)

        });
    })


});