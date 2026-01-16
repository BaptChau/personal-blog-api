class PublicUserController {

    getToken(req, res) {
        const token = "some_generated_token";
        res.json({ token });
    }
    
}

export default new PublicUserController();
