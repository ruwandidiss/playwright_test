const { test, expect } = require('@playwright/test');

test.describe('Swift Translator - Singlish to Sinhala', () => {

  test('Pos_Fun_0001 - Simple greeting', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    const inputBox = page.locator('#singlishText');
    const outputBox = page.locator('#sinhalaText');

    await inputBox.fill('suba udhasanak');

    await expect(outputBox).toContainText('සුබ උදෑසනක්');
  });

  test('Pos_Fun_0002 - Asking name ', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    const inputBox = page.locator('#singlishText');
    const outputBox = page.locator('#sinhalaText');

    await inputBox.fill('oyaage nama mokakdha? ');

    await expect(outputBox).toContainText('ඔයාගෙ නම මොකක්ද?');
  });

  test('Pos_Fun_0003 -Command sentence  ', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    const inputBox = page.locator('#singlishText');
    const outputBox = page.locator('#sinhalaText');

    await inputBox.fill('mama iiye paeLayak hitevva');

    await expect(outputBox).toContainText('ඔමම ඊයේ පැළයක් හිටෙව්ව  ');
  });

  test('Pos_Fun_0004 -Future tense  ', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    const inputBox = page.locator('#singlishText');
    const outputBox = page.locator('#sinhalaText');

    await inputBox.fill('Api labana badhaadhaa kandy yamudha?');

    await expect(outputBox).toContainText('අපි ලබන බදාදා kandy යමුද? ');
  });

  test('Pos_Fun_0005 -Mix language  ', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    const inputBox = page.locator('#singlishText');
    const outputBox = page.locator('#sinhalaText');

    await inputBox.fill('meeka magee computer eka ');

    await expect(outputBox).toContainText('මේක මගේ computer එක ? ');
  });

  test('Pos_Fun_0006 -Nagative   ', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    const inputBox = page.locator('#singlishText');
    const outputBox = page.locator('#sinhalaText');

    await inputBox.fill('mama thaama kaeeve naee ');

    await expect(outputBox).toContainText('මම තාම කෑවෙ නෑ ');
  });

  test('Pos_Fun_0007 -Number usage  ', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    const inputBox = page.locator('#singlishText');
    const outputBox = page.locator('#sinhalaText');

    await inputBox.fill('mata salli 500 dhenna ');

    await expect(outputBox).toContainText('මට සල්ලි 500 දෙන්න ');
  });

  test('Pos_Fun_0008 - Common places ', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    const inputBox = page.locator('#singlishText');
    const outputBox = page.locator('#sinhalaText');

    await inputBox.fill('Api dhaen galle yanavaa ');

    await expect(outputBox).toContainText('අපි දැන් galle යනවා');
  });

  test('Pos_Fun_0009 - Plural form', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    const inputBox = page.locator('#singlishText');
    const outputBox = page.locator('#sinhalaText');

    await inputBox.fill('Lamayi sellam karanava  ');

    await expect(outputBox).toContainText('ළමයි සෙල්ලම් කරනව ');
  });

  test('Pos_Fun_0010 - Request phrase  ', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    const inputBox = page.locator('#singlishText');
    const outputBox = page.locator('#sinhalaText');

    await inputBox.fill('karuNaakaralaa help ekak dhenna   ');

    await expect(outputBox).toContainText('කරුණාකරලා help එකක් දෙන්න ');
  });

  test('Pos_Fun_0011 - Time referance ', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    const inputBox = page.locator('#singlishText');
    const outputBox = page.locator('#sinhalaText');

    await inputBox.fill('dhaen velaava 10.00 am ');

    await expect(outputBox).toContainText('දැන් වෙලාව 10.00 am ');
  });

  test('Pos_Fun_0012 - Long pharagraph  ', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    const inputBox = page.locator('#singlishText');
    const outputBox = page.locator('#sinhalaText');

    await inputBox.fill('udheeta mama enakam inna class ekata yanna .ethakota api dhennata ekata yanna puluvan. ethkota baya venna dheyak naee. amma kivva oyaa ekka yanna kiyalaa ammaa passe ennam kivva ehema hodhayi needha  oyaa mokadha hithannee eegaena  ');

    await expect(outputBox).toContainText('උදේට මම එනකම් ඉන්න class එකට යන්න .එතකොට අපි දෙන්නට එකට යන්න පුලුවන්. එත්කොට බය වෙන්න දෙයක් නෑ. අම්ම කිව්ව ඔයා එක්ක යන්න කියලා අම්මා පස්සෙ එන්නම් කිව්ව එහෙම හොදයි නේද  ඔයා මොකද හිතන්නේ ඒගැන  ');
  });

  test('Pos_Fun_0013- join two sentence   ', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    const inputBox = page.locator('#singlishText');
    const outputBox = page.locator('#sinhalaText');

    await inputBox.fill('oyaata tharaha giyaadha mama ehenam passe ennam');

    await expect(outputBox).toContainText('ඔයාට තරහ ගියාද මම එහෙනම් පස්සෙ එන්නම්');
  });

  test('Pos_Fun_0014- cammands forms  ', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    const inputBox = page.locator('#singlishText');
    const outputBox = page.locator('#sinhalaText');

    await inputBox.fill('othanin oya kathura thiyanna ');

    await expect(outputBox).toContainText('ඔතනින් ඔය කතුර තියන්න');
  });

  test('Pos_Fun_0015-  request sentence  ', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    const inputBox = page.locator('#singlishText');
    const outputBox = page.locator('#sinhalaText');

    await inputBox.fill('oyaata puvannam eeka karanna  ');

    await expect(outputBox).toContainText('ඔයාට පුවන්නම් ඒක කරන්න');
  });

  test('Pos_Fun_0016-  informal sentence  ', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    const inputBox = page.locator('#singlishText');
    const outputBox = page.locator('#sinhalaText');

    await inputBox.fill('oyaa kiyanna eeka  ');

    await expect(outputBox).toContainText('ඔයා කියන්න ඒක ');
  });

  test('Pos_Fun_0017-  with space sentences  ', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    const inputBox = page.locator('#singlishText');
    const outputBox = page.locator('#sinhalaText');

    await inputBox.fill(' mata biima thiyanna  ');

    await expect(outputBox).toContainText(' මට බීම තියන්න');
  });

  test('Pos_Fun_0018-  repeate word  ', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    const inputBox = page.locator('#singlishText');
    const outputBox = page.locator('#sinhalaText');

    await inputBox.fill(' haa haa ehema karamudha ');

    await expect(outputBox).toContainText(' හා හා එහෙම කරමුද');
  });

  test('Pos_Fun_0019- Negation sentence   ', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    const inputBox = page.locator('#singlishText');
    const outputBox = page.locator('#sinhalaText');

    await inputBox.fill(' mama eekata yanne naee');

    await expect(outputBox).toContainText('මම ඒකට යන්නෙ නෑ');
  });

  test('Pos_Fun_0020-singuler sentence  ', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    const inputBox = page.locator('#singlishText');
    const outputBox = page.locator('#sinhalaText');

    await inputBox.fill(' mama gedhara giyaa ');

    await expect(outputBox).toContainText('මම ගෙදර ගියා');
  });

  test('Pos_Fun_0021-plural sentence+numbers and time ', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    const inputBox = page.locator('#singlishText');
    const outputBox = page.locator('#sinhalaText');

    await inputBox.fill(' api kamu 3.00 vedhdhi');

    await expect(outputBox).toContainText('අපි කමු 3.00 වෙද්දි');
  });

  test('Pos_Fun_0022-request with politeness ', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    const inputBox = page.locator('#singlishText');
    const outputBox = page.locator('#sinhalaText');

    await inputBox.fill(' puluvannam eeka pennanna mata ');

    await expect(outputBox).toContainText('පුලුවන්නම් ඒක පෙන්නන්න මට ');
  });

  test('Pos_Fun_0023-short forms+mix english  ', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    const inputBox = page.locator('#singlishText');
    const outputBox = page.locator('#sinhalaText');

    await inputBox.fill(' mata oyage NIC eka dhenna  ');

    await expect(outputBox).toContainText('මට ඔයගෙ NIC එක දෙන්න ');
  });

  test('Pos_Fun_0024-punctuation symbols   ', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    const inputBox = page.locator('#singlishText');
    const outputBox = page.locator('#sinhalaText');

    await inputBox.fill(' kaeema / vathura / sapaththu okkooma ganna   ');

    await expect(outputBox).toContainText('කෑම / වතුර / සපත්තු ඔක්කෝම ගන්න ');
  });

  test('Pos_Fun_0025-  currency  ', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    const inputBox = page.locator('#singlishText');
    const outputBox = page.locator('#sinhalaText');

    await inputBox.fill(' eeka RS 3000 vithara unaa   ');

    await expect(outputBox).toContainText('ඒක RS 3000 විතර උනා ');
  });

  test('Neg_Fun_0026 - missing space', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    await page.locator('textarea').nth(0)
      .fill('matabiimathiyannaepaaheta ');

    await expect(page.locator('textarea').nth(1))
      .not.toBeEmpty();
  });

  test('Neg_Fun_0027 - not convert to  sinhala', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    await page.locator('textarea').nth(0)
      .fill('oyaa eka dheevi  kiyala kiwwa ');

    await expect(page.locator('textarea').nth(1))
      .not.toBeEmpty();
  });

  test('Neg_Fun_0028 - dobule letter typo', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    await page.locator('textarea').nth(0)
      .fill('ammaaa enna kivva  ');

    await expect(page.locator('textarea').nth(1))
      .not.toBeEmpty();
  });

  test('Neg_Fun_0029 - technical english abbreviation', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    await page.locator('textarea').nth(0)
      .fill('API ekak hadanna oonee ');

    await expect(page.locator('textarea').nth(1))
      .not.toBeEmpty();
  });

  test('Neg_Fun_0030 - mix capital', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    await page.locator('textarea').nth(0)
      .fill('mAmA gEdHaRa yAnAvA');

    await expect(page.locator('textarea').nth(1))
      .not.toBeEmpty();
  });

  test('Neg_Fun_0031 - mix technical terms+symbols', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    await page.locator('textarea').nth(0)
      .fill('maths {1+1= 2} y');

    await expect(page.locator('textarea').nth(1))
      .not.toBeEmpty();
  });

  test('Neg_Fun_0032 -not convert to  sinhala', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    await page.locator('textarea').nth(0)
      .fill('Vanakkam oyaata kohomadha');

    await expect(page.locator('textarea').nth(1))
      .not.toBeEmpty();
  });

  test('Neg_Fun_0033 -not convert to  sinhala+ phonetic mapping errors', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    await page.locator('textarea').nth(0)
      .fill('Nuwaraeliyaa balanna giyaa api ');

    await expect(page.locator('textarea').nth(1))
      .not.toBeEmpty();
  });

  test('Neg_Fun_0034 -handling captalized english words', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    await page.locator('textarea').nth(0)
      .fill('API AMMA EKKA meeka kathaa karamu ');

    await expect(page.locator('textarea').nth(1))
      .not.toBeEmpty();
  });

  test('Neg_Fun_0035 -handle hyphenated words and percentage signs', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    await page.locator('textarea').nth(0)
      .fill('badu vala ganam vadi-veema 50%k velaa ');

    await expect(page.locator('textarea').nth(1))
      .not.toBeEmpty();
  });

  test('Neg_Fun_0036 -handle hyphenated words and percentage signs help  ', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    await page.locator('textarea').nth(0)
      .fill('help me !! ');

    await expect(page.locator('textarea').nth(1))
      .not.toBeEmpty();
  });

  test('Neg_Fun_0037 -multiple space  ', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    await page.locator('textarea').nth(0)
      .fill('mama     kaeema     gannava  ');

    await expect(page.locator('textarea').nth(1))
      .not.toBeEmpty();
  });

  test('Pos_UI_0038 – Clearing input clears output box', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    const input = page.locator('textarea').nth(0);
    const output = page.locator('textarea').nth(1);

    await input.fill('oyaata kohomadha?');
    await expect(output).not.toBeEmpty();

    await input.press('Control+A');
    await input.press('Delete');

    await expect(output).toBeEmpty();
  });

  test('Neg_UI_0001 – UI layout breaks on mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('https://www.swifttranslator.com/');

    const body = page.locator('body');

    const hasHorizontalOverflow = await body.evaluate(() => {
      return document.body.scrollWidth > document.body.clientWidth;
    });

    expect(hasHorizontalOverflow).toBe(true);
  });

});

