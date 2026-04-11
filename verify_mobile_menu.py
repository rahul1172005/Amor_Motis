from playwright.sync_api import sync_playwright
import os

def run_cuj(page):
    page.set_viewport_size({"width": 375, "height": 812})
    page.goto("http://localhost:3000")
    page.wait_for_timeout(2000)

    menu_button = page.get_by_label("Toggle mobile menu")
    menu_button.focus()
    page.wait_for_timeout(1000)

    page.screenshot(path="verification.png")

    page.keyboard.press("Enter")
    page.wait_for_timeout(1500)

if __name__ == "__main__":
    os.makedirs("videos", exist_ok=True)

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            record_video_dir="videos"
        )
        page = context.new_page()
        try:
            run_cuj(page)
        finally:
            context.close()
            browser.close()
