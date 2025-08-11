import { 
  formatPrice, 
  calculateDiscount, 
  getCreditPricing, 
  validateImageFile,
  generateImageId,
  getImageUrl
} from '@/lib/utils'

describe('Utils', () => {
  describe('formatPrice', () => {
    it('formats prices correctly', () => {
      expect(formatPrice(0.99)).toBe('$0.99')
      expect(formatPrice(4.49)).toBe('$4.49')
      expect(formatPrice(39.99)).toBe('$39.99')
      expect(formatPrice(100)).toBe('$100.00')
    })
  })

  describe('calculateDiscount', () => {
    it('calculates discount percentage correctly', () => {
      expect(calculateDiscount(10, 9)).toBe(10)
      expect(calculateDiscount(100, 80)).toBe(20)
      expect(calculateDiscount(4.95, 4.49)).toBe(9)
    })

    it('returns 0 for no discount', () => {
      expect(calculateDiscount(10, 10)).toBe(0)
    })
  })

  describe('getCreditPricing', () => {
    it('returns correct pricing for 1 credit', () => {
      const pricing = getCreditPricing(1)
      expect(pricing.price).toBe(0.99)
      expect(pricing.discount).toBe(0)
      expect(pricing.originalPrice).toBe(0.99)
      expect(pricing.pricePerCredit).toBe(0.99)
    })

    it('returns correct pricing for 5 credits with discount', () => {
      const pricing = getCreditPricing(5)
      expect(pricing.price).toBe(4.49)
      expect(pricing.discount).toBe(10)
      expect(pricing.originalPrice).toBe(4.95)
      expect(pricing.pricePerCredit).toBe(0.898)
    })

    it('returns correct pricing for 50 credits with best discount', () => {
      const pricing = getCreditPricing(50)
      expect(pricing.price).toBe(39.99)
      expect(pricing.discount).toBe(20)
      expect(pricing.originalPrice).toBe(49.5)
      expect(pricing.pricePerCredit).toBeCloseTo(0.7998, 4)
    })
  })

  describe('validateImageFile', () => {
    it('validates JPEG files correctly', () => {
      const mockFile = new File([''], 'test.jpg', { type: 'image/jpeg' })
      Object.defineProperty(mockFile, 'size', { value: 1024 * 1024 }) // 1MB
      
      const result = validateImageFile(mockFile)
      expect(result.valid).toBe(true)
      expect(result.error).toBeUndefined()
    })

    it('validates PNG files correctly', () => {
      const mockFile = new File([''], 'test.png', { type: 'image/png' })
      Object.defineProperty(mockFile, 'size', { value: 1024 * 1024 })
      
      const result = validateImageFile(mockFile)
      expect(result.valid).toBe(true)
    })

    it('rejects unsupported file types', () => {
      const mockFile = new File([''], 'test.gif', { type: 'image/gif' })
      Object.defineProperty(mockFile, 'size', { value: 1024 * 1024 })
      
      const result = validateImageFile(mockFile)
      expect(result.valid).toBe(false)
      expect(result.error).toBe('Please upload a JPEG, PNG, or WebP image')
    })

    it('rejects files that are too large', () => {
      const mockFile = new File([''], 'test.jpg', { type: 'image/jpeg' })
      Object.defineProperty(mockFile, 'size', { value: 11 * 1024 * 1024 }) // 11MB
      
      const result = validateImageFile(mockFile)
      expect(result.valid).toBe(false)
      expect(result.error).toBe('Image must be less than 10MB')
    })
  })

  describe('generateImageId', () => {
    it('generates a valid image ID', () => {
      const id = generateImageId()
      expect(id).toMatch(/^img_\d+_[a-z0-9]+$/)
    })

    it('generates unique IDs', () => {
      const id1 = generateImageId()
      const id2 = generateImageId()
      expect(id1).not.toBe(id2)
    })
  })

  describe('getImageUrl', () => {
    const originalEnv = process.env.NEXT_PUBLIC_SUPABASE_URL

    beforeEach(() => {
      process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://test.supabase.co'
    })

    afterEach(() => {
      process.env.NEXT_PUBLIC_SUPABASE_URL = originalEnv
    })

    it('constructs correct image URL', () => {
      const url = getImageUrl('bucket/image.jpg')
      expect(url).toBe('https://test.supabase.co/storage/v1/object/public/bucket/image.jpg')
    })
  })
})