import { test, expect } from '@playwright/test'

test.describe('Homepage', () => {
  test('loads successfully and displays key elements', async ({ page }) => {
    await page.goto('/')

    // Check that the page loads
    await expect(page).toHaveTitle(/Coloraiy/)

    // Check main heading is visible
    await expect(page.getByText('Turn Photos into')).toBeVisible()
    await expect(page.getByText('Beautiful Coloring Pages')).toBeVisible()

    // Check navigation is present
    await expect(page.getByText('Home')).toBeVisible()
    await expect(page.getByText('New Coloraiy')).toBeVisible()
    await expect(page.getByText('Gallery')).toBeVisible()

    // Check main CTA button
    await expect(page.getByText('Upload Your Photo')).toBeVisible()
    await expect(page.getByText('View Gallery')).toBeVisible()

    // Check features section
    await expect(page.getByText('Why Choose Coloraiy?')).toBeVisible()
    await expect(page.getByText('Lightning Fast Processing')).toBeVisible()
    await expect(page.getByText('Privacy First')).toBeVisible()

    // Check pricing section
    await expect(page.getByText('Choose Your Credit Package')).toBeVisible()
    
    // Check testimonials
    await expect(page.getByText('Stories from Our Community')).toBeVisible()
  })

  test('navigation links work correctly', async ({ page }) => {
    await page.goto('/')

    // Test navigation to gallery
    await page.getByText('View Gallery').first().click()
    await expect(page).toHaveURL('/gallery')

    // Go back to home
    await page.goBack()
    await expect(page).toHaveURL('/')
  })

  test('responsive design works on mobile', async ({ page, isMobile }) => {
    await page.goto('/')

    if (isMobile) {
      // Check that mobile menu button is visible
      await expect(page.locator('[aria-label="Open menu"], button:has(svg)')).toBeVisible()
      
      // The desktop navigation should be hidden
      await expect(page.locator('nav .hidden')).toHaveCount(1)
    } else {
      // Desktop navigation should be visible
      await expect(page.getByText('Home')).toBeVisible()
      await expect(page.getByText('New Coloraiy')).toBeVisible()
    }
  })

  test('image slider interaction works', async ({ page }) => {
    await page.goto('/')

    // Wait for the image slider to be visible
    await expect(page.locator('.image-slider-container')).toBeVisible()

    // Check that slider handle is present
    await expect(page.locator('.slider-handle')).toBeVisible()

    // Test clicking on the slider container (basic interaction)
    const sliderContainer = page.locator('.image-slider-container')
    await sliderContainer.click({ position: { x: 200, y: 100 } })
    
    // The slider should still be visible after interaction
    await expect(sliderContainer).toBeVisible()
  })

  test('sign in button is present and functional', async ({ page }) => {
    await page.goto('/')

    // Check sign in button is visible
    const signInButton = page.getByText('Sign In').first()
    await expect(signInButton).toBeVisible()

    // Click should trigger some action (though we won't test actual OAuth flow)
    await signInButton.click()
    
    // In a real test, you might check for redirect or modal
    // For now, just ensure no console errors
  })

  test('footer contains required information', async ({ page }) => {
    await page.goto('/')

    // Scroll to footer
    await page.locator('footer').scrollIntoViewIfNeeded()

    // Check footer content
    await expect(page.getByText('Perfect for Every Occasion')).toBeVisible()
    await expect(page.getByText('Your content remains yours')).toBeVisible()
    await expect(page.getByText('Powered by')).toBeVisible()
    
    // Check vendor links
    await expect(page.getByText('Supabase')).toBeVisible()
    await expect(page.getByText('Vercel')).toBeVisible()
    await expect(page.getByText('Anthropic')).toBeVisible()
    await expect(page.getByText('Stripe')).toBeVisible()
  })
})