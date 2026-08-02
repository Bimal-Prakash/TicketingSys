import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://konipmvagdaxbebhttzq.supabase.co'
const supabaseKey = 'sb_publishable_1bIdMZPifcJTvmdYhbMH8A_3dI7d_jE'
const supabase = createClient(supabaseUrl, supabaseKey)

async function test() {
  const { data, error } = await supabase.auth.resetPasswordForEmail('bimalpb123@gmail.com', {
    redirectTo: 'https://ticketing-sys-theta.vercel.app/auth/callback?next=/reset-password',
  })
  console.log(data, error)
}

test()
