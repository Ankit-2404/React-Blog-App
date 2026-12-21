import conf from '../conf.js'

export class AuthService {
    client = new Client();
    account;

    constructor(){
        this.client
        .setEndpoint(conf.endpoint)
        .setProject(conf.projectId)
    }
}

const authService = new AuthService();
export default authService