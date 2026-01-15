import NOAAS from '@/components/NOAAS/NOAAS'
import { getRandomReason } from '@/lib/data'
import React from 'react'

export default async function page() {
  const reason = await getRandomReason()

  return(
    <div className='container mx-auto'>
       <NOAAS reason={reason} />
    </div>
  )
}
