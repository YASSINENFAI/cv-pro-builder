import handler from '../../pages/api/generate-suggestion'

const createMockReqRes = (body = {}, method = 'POST', origin = 'http://localhost:3000') => {
    const req = {
        method,
        body,
        headers: { origin }
    }
    const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn().mockReturnThis(),
        end: jest.fn().mockReturnThis(),
        setHeader: jest.fn(),
    }
    return { req, res }
}

describe('API: generate-suggestion', () => {
    const originalEnv = process.env

    beforeEach(() => {
        jest.resetModules()
        process.env = { ...originalEnv }
    })

    afterAll(() => {
        process.env = originalEnv
    })

    it('returns 405 for non-POST methods', async () => {
        const { req, res } = createMockReqRes({}, 'GET')
        await handler(req, res)
        expect(res.status).toHaveBeenCalledWith(405)
        expect(res.json).toHaveBeenCalledWith({ error: 'Method not allowed' })
    })

    it('returns 200 for OPTIONS (CORS preflight)', async () => {
        const { req, res } = createMockReqRes({}, 'OPTIONS')
        await handler(req, res)
        expect(res.status).toHaveBeenCalledWith(200)
    })

    it('returns 400 when missing required fields', async () => {
        const { req, res } = createMockReqRes({ section: 'summary' })
        await handler(req, res)
        expect(res.status).toHaveBeenCalledWith(400)
        expect(res.json).toHaveBeenCalledWith({ error: 'Missing required fields: section, userInput' })
    })

    it('returns 500 when no API keys are configured', async () => {
        delete process.env.GEMINI_API_KEY
        delete process.env.GROQ_API_KEY
        delete process.env.OPENROUTER_API_KEY
        const { req, res } = createMockReqRes({ section: 'summary', userInput: 'test' })
        await handler(req, res)
        expect(res.status).toHaveBeenCalledWith(500)
    })

    it('sets CORS headers for allowed origins', async () => {
        const { req, res } = createMockReqRes({}, 'OPTIONS', 'http://localhost:3000')
        await handler(req, res)
        expect(res.setHeader).toHaveBeenCalledWith('Access-Control-Allow-Origin', 'http://localhost:3000')
    })

    it('does not set CORS origin for unknown origins', async () => {
        const { req, res } = createMockReqRes({}, 'OPTIONS', 'http://evil.com')
        await handler(req, res)
        const originCalls = res.setHeader.mock.calls.filter(c => c[0] === 'Access-Control-Allow-Origin')
        expect(originCalls.length).toBe(0)
    })
})
