interface userType 
{
    id: number;
    username: string;
    email: string;
}
interface apiRes
{
    success: boolean;
    token?: string;
    message?: string;
    user?: userType;
}
export class user
{
    token?: string | undefined;
    constructor(token?: string)
    {
        this.token = token;
    }
    async Login(username: string, password: string)
    {
        try 
        {
            const response = await fetch('https://front.ge/API/login.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, password})
            });
            const data : apiRes = await response.json();
            if (data.success && data.token) {
                this.token = data.token;
                localStorage.setItem('authToken', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                window.location.href = "dashboard.html";
            }
            
        }
        catch (error) {
        }
    }
    async checkAuth() {
        if (!this.token) {
            console.log('No token');
        }
        try {
            const response = await fetch('https://front.ge/API/verify.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ token: this.token })
            });
            const data:apiRes = await response.json();
            console.log(data);
        }
        catch (error) {
            console.log("error");
        }
    }
    async logout() {
        if (this.token) {
            console.log("you are logged out!");
        }
        try {
            const response = await fetch('https://front.ge/API/logout.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ token: this.token})
            });
            const data:apiRes = await response.json();
            localStorage.removeItem('authToken');
            localStorage.removeItem('user');
            window.location.href = "index.html";
        }
        catch (error) {
            console.log("error");
        }
    }
}