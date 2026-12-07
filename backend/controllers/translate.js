async function translateController(req, res, next) {
    try {
        const { input, source = 'en', result } = req.body;

        if(!input || !result) {
            return res.status(400).json({error : 'text and target are required' });

        }

        const params = new URLSearchParams({
            q: input,
            langpair: `${source}|${result}`,
        });

        const response = await fetch(`https://api.mymemory.translated.net/get?${params}`)

        const data = await response.json();

        if (data.responseStatus != 200) {
            return next(createHttpError(400, 'Translation did not work'))
        }

        res.json({data: data.responseData.translatedText});
    

    }   catch (error) {
        next(error)
    }
}

export { translateController };