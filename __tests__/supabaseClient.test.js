import { supabase } from '../lib/supabaseClient'

describe('Supabase Client', () => {
    const originalEnv = process.env

    beforeEach(() => {
        jest.resetModules()
        process.env = { ...originalEnv }
    })

    afterAll(() => {
        process.env = originalEnv
    })

    it('returns null when env variables are missing', () => {
        delete process.env.NEXT_PUBLIC_SUPABASE_URL
        delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
        jest.isolateModules(() => {
            const { supabase: client } = require('../lib/supabaseClient')
            expect(client).toBeNull()
        })
    })
})
