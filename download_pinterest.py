from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.common.by import By
import requests
import time
import sys
# Заголовки

headers = {
    "accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
    "accept-language": "ru-RU,ru;q=0.9,en-US;q=0.8,en;q=0.7",
    "cache-control": "max-age=0",
    "upgrade-insecure-requests": "1",
    "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/144.0.0.0 Safari/537.36",
    "referer": "https://www.google.com/"
}




options = Options()
cookies = [
    {
        "name": "csrftoken",
        "value": "dee92ff3fd582e9ac52d01826a06c92d"
    },
    {
        "name": "_pinterest_sess",
        "value": "TWc9PSZ6VmdTRWVCbSt2dGs3RThRUmk2Mkw2bEJwdWJ0RW9OWU5KOVQwUU9xS2lVbHB0Skh4VWtOaHBRQ2d4WUNMcS9FWDljZXRjZ2xaU2dScWRhblV5dUdzS3dyUVR4YzNONkl0T0RiY3RTV2xocz0mN0djYVc0U3ErdHAxR2lGbUxUcUFwbDJYcVVzPQ=="
    },
    {
        "name": "_auth",
        "value": "0"
    },
    {
        "name": "_routing_id",
        "value": "0c4b1e26-0795-4c61-a36d-d1f6a8f48891"
    },
    {
        "name": "sessionFunnelEventLogged",
        "value": "1"
    },
    {
        "name": "g_state",
        "value": '{"i_l":1,"i_ll":1769948558142,"i_b":"S+BCXhbeC8w+gTmzrejQmOKRn1PmMvs2svug1jRj14o","i_e":{"enable_itp_optimization":0},"i_p":1769955774125}'
    }
]

#options=options
options.add_argument('--start-maximized')
options.add_argument('--headless')
driver = webdriver.Chrome(options=options)
if len(sys.argv) > 2:
    list_url = [sys.argv[1]]
    number = sys.argv[2]
else:
    print("Errapp")
    sys.exit()


#https://ru.pinterest.com/pin/323274079522871188/

for url in list_url:
    driver.get(url)

    print("site")
    for i in range(15):
        time.sleep(1)
    ran = 2
    num = 1
    progress = 0
    for k in range(int(number)):
        print(progress)
        num = num + k
        for i in range(11):
        
            css_selector_value = "[data-test-pin-slot-index='{}']".format(ran)
            try:
                element = driver.find_element(By.CSS_SELECTOR, css_selector_value)
            except Exception:
                test_num = ran - 5
                
                corect = True
                while corect:
                    try:
                        css_value = "[data-test-pin-slot-index='{}']".format(test_num)
                        element = driver.find_element(By.CSS_SELECTOR, css_value)
                    except Exception:
                        test_num = test_num + 1
                        
                    
                    corect = False
                    
                    ran = test_num

            a_element = element.find_element(By.TAG_NAME, "a")
            clean_a = a_element.get_attribute("href").replace("https://ru.pinterest.com/", "").replace("/", "").replace("-", "").replace(" ", "")
            
            if (element.find_element(By.XPATH, "//img")):
        
                child_element = element.find_element(By.XPATH, ".//img")
                
                with open(f"src/icon_song/song{clean_a}.jpg", "wb") as file:
                    file.write(requests.get(child_element.get_attribute("src")).content)
            ran = ran + 1
        driver.execute_script("window.scrollBy(0, 800);")
        time.sleep(5)
        ran = ran + 4
        progress = progress + 1

    driver.quit()

