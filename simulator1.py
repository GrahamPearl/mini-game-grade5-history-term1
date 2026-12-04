import os
import time
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import WebDriverWait

STEP_DELAY = 1.0  # Seconds between actions; increase to slow down review


def highlight(driver, el, duration=0.3):
    driver.execute_script(
        "arguments[0].style.outline='3px solid #e11d48'; arguments[0].style.outlineOffset='2px';",
        el,
    )
    time.sleep(duration)
    driver.execute_script("arguments[0].style.outline=''; arguments[0].style.outlineOffset='';", el)


def click_paced(driver, wait, by, locator, delay=STEP_DELAY):
    el = wait.until(EC.element_to_be_clickable((by, locator)))
    driver.execute_script("arguments[0].scrollIntoView({block: 'nearest'});", el)
    highlight(driver, el)
    el.click()
    time.sleep(delay)


def run_bot(target_url, step_delay=1.0):
    options = webdriver.ChromeOptions()
    options.add_argument("--start-maximized")
    driver = webdriver.Chrome(options=options)
    wait = WebDriverWait(driver, 10)

    try:
        driver.get(target_url)
        time.sleep(step_delay)

        # 1. Answer first timeline card and found Durban on (66, 66)
        click_paced(driver, wait, By.CSS_SELECTOR, "#cardChoicesRow button:not([disabled])", step_delay)
        click_paced(driver, wait, By.CSS_SELECTOR, '[data-subtab="terrain"]', step_delay)
        click_paced(driver, wait, By.ID, "foundTownBtn", step_delay)

        # 2. Advance time and inspect seasonal crops tab
        click_paced(driver, wait, By.ID, "nextYearBtn", step_delay)
        click_paced(driver, wait, By.CSS_SELECTOR, '[data-subtab="crops"]', step_delay)
        click_paced(driver, wait, By.ID, "plantCropBtn", step_delay)

        # 3. Open and close Teacher LAN Report modal
        click_paced(driver, wait, By.ID, "exportLanBtn", step_delay)
        click_paced(driver, wait, By.ID, "closeLanModalBtn", step_delay)
    finally:
        driver.quit()


if __name__ == "__main__":
    # Prefer serving the folder locally (e.g., `python -m http.server 8000`) over file://
    url = os.environ.get("KZN_GAME_URL", "http://localhost:8000/index.html")
    run_bot(url, step_delay=STEP_DELAY)