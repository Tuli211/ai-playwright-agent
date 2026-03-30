class  APIUtils{

    constructor(apiContext, loginPayLoad){
        this.apiContext = apiContext;
        this.loginPayLoad = loginPayLoad;
    }

    async getToken(){
         const loginResponse = await this.apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login',
                {
                    data : this.loginPayLoad
                });
        
            const loginResponseJson = await loginResponse.json();
            const token = await loginResponseJson.token;
            return token;
    }

    async addProductToCart(addToCartPayLoad){
        const addedProdResponse = await this.apiContext.post('https://rahulshettyacademy.com/api/ecom/user/add-to-cart',
                {
                    data : addToCartPayLoad,
                    Headers:{
                        'Authorization':this.getToken(),
                        'content-type':'application/json'
                     },
                });
        
            const addedProdResponseJSON = await addedProdResponse.json();
             const successMsg = await addedProdResponseJSON.message;
             console.log(successMsg);
           // return successMsg;
    }
}

 module.exports={APIUtils};