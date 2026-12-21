import {it, expect} from 'vitest'
import {cn} from './utils'
it('merges paper sizing and typography independently of ink',()=>{
  expect(cn('text-success-foreground text-sm', 'text-dialog')).toBe('text-success-foreground text-dialog')
  expect(cn('font-hand font-bold shadow-paper','shadow-card')).toBe('font-hand font-bold shadow-card')
})
