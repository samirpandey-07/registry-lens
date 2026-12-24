from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
import os
os.chdir('site')
server=ThreadingHTTPServer(('127.0.0.1',0),SimpleHTTPRequestHandler)
Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    for width in (320,768,1440):
        page=browser.new_page(viewport=dict(width=width,height=900))
        page.set_default_timeout(2000)
        requests=[]
        page.on("request", lambda request: requests.append(request.url))
        page.goto('http://127.0.0.1:'+str(server.server_port))
        page.get_by_text('Check identifiers',exact=True).click()
        page.get_by_text('Enter at least',exact=False).wait_for()
        page.get_by_text('Try sample').click()
        page.get_by_text('3 valid · 2 invalid').wait_for()
        assert page.locator('tbody tr').count()==5
        from contrast import check_colors
        assert page.get_by_role("textbox",name="Identifiers").count()==1
        for name in ("Try sample","Check identifiers","Clear"):
            assert page.get_by_role("button",name=name).count()==1
        table=page.get_by_role("table",name="Identifier results")
        assert table.get_by_role("columnheader").count()==7
        assert page.get_by_role("status").inner_text()=="3 valid · 2 invalid"
        session=page.context.new_cdp_session(page)
        nodes=session.send('Accessibility.getFullAXTree')['nodes']
        live=next(node for node in nodes if node['role']['value']=='status')
        props={item['name']:item['value']['value'] for item in live['properties']}
        assert props.get('live')=='polite' and props.get('atomic'),props
        assert sum(node['role']['value']=='columnheader' for node in nodes)==7
        session.detach()
        check_colors(page)
        import csv
        assert page.get_by_text('NIC 17110',exact=True).is_visible()
        assert page.get_by_text('Verified mapping',exact=True).count()==2
        assert page.locator('a#mca').is_visible()
        for name,count in [('Invalid 2',2),('Valid 3',3),('All 5',5)]:
            btn=page.get_by_role('button',name=name,exact=True)
            btn.click()
            assert btn.get_attribute('aria-pressed')=='true'
            assert page.locator('tbody tr').count()==count
            with page.expect_download() as event:
                page.locator('#export').click()
            with open(event.value.path(),encoding='utf-8-sig',newline='') as f:
                data=list(csv.reader(f))
            assert len(data)==count+1 and all(len(row)==10 for row in data)
            if count==2: assert [r[0] for r in data[1:]]==['4','5']
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        if os.getenv('V4'):
            page.screenshot(path=f'../../registry-v4-{width}.png',full_page=True)
        page.locator('textarea').fill('=1+2,"A"')
        assert page.locator('#export').is_hidden()
        page.get_by_text('Check identifiers',exact=True).click()
        page.get_by_role('button',name='Valid 0',exact=True).click()
        assert page.locator('#export').is_disabled() and page.locator('table').is_hidden()
        page.get_by_role('button',name='All 1',exact=True).click()
        with page.expect_download() as event:
            page.locator('#export').click()
        with open(event.value.path(),encoding='utf-8-sig',newline='') as f:
            assert list(csv.reader(f))[1][1]=="'=1+2,\"A\""
        if os.getenv("CAPTURE") and width != 768: page.screenshot(path=f"../../filesure-{width}.png",full_page=True)
        page.locator('textarea').fill('A'*5000+'\nAAA-1234')
        page.get_by_text('Check identifiers',exact=True).click()
        page.get_by_text('1 valid · 1 invalid').wait_for()
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        print(width,'passed')
        page.locator('textarea').fill('U01252JK2024OPC016011\nU12345MH2020FLC000001\nU12345MH2020FTC000002')
        page.get_by_text('Check identifiers',exact=True).click()
        for label in ['One person company','ambiguous historical code','Foreign private limited']:
            page.locator('tbody').get_by_text(label).wait_for()
        page.locator('summary').click()
        assert page.locator('details a').count()==4
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        print(width,'source checks passed')
        page.locator('textarea').fill('L17110MH\n12345678\nAAA1234\nAAA-1234')
        page.get_by_text('Check identifiers',exact=True).click()
        page.get_by_text('1 valid · 3 invalid').wait_for()
        rows=page.locator('tbody tr')
        print(width,rows.first.inner_text())
        if os.getenv('REVIEW_CAPTURE'):
            page.screenshot(path=f"../../filesure-fix-{width}.png",full_page=True)
        assert 'Incomplete CIN. Received 8 of 21 characters.' in rows.first.inner_text()
        assert '21 for CIN or 8 for LLPIN' in rows.nth(1).inner_text()
        assert 'hyphen at position 4' in rows.nth(2).inner_text()
        assert 'LLP' in rows.nth(3).inner_text()
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        field=page.locator('#ids')
        sample=page.locator('#sample')
        status=page.locator('#status')
        original='  AAA-9876\nL17110MH  '
        field.fill(original)
        assert rows.count()==0 and page.locator('table').is_hidden()
        sample.scroll_into_view_if_needed()
        box=sample.bounding_box()
        page.mouse.click(box['x']+box['width']/2,box['y']+box['height']/2)
        assert field.input_value()==original, repr(field.input_value())
        assert sample.is_disabled() and page.locator('#sample-help').is_visible()
        field.focus()
        page.keyboard.press('Tab')
        page.keyboard.press('Enter')
        assert status.inner_text()=='1 valid · 1 invalid'
        if os.getenv('GUARD_CAPTURE'):
            page.screenshot(path=f'../../filesure-guard-{width}.png',full_page=True)
        page.keyboard.press('Tab')
        assert page.locator('[type=reset]').evaluate('el=>el===document.activeElement')
        page.keyboard.press('Enter')
        assert not field.input_value() and sample.is_enabled() and rows.count()==0
        field.focus()
        for key in ('Tab','Tab','Enter'):
            page.keyboard.press(key)
        assert rows.count()==5 and sample.is_disabled()
        assert status.inner_text()=='3 valid · 2 invalid'
        field.fill(' ')
        assert sample.is_disabled() and rows.count()==0
        field.fill('')
        assert sample.is_enabled()
        for value,count,message in [
            ('AAA-1234\n'*500,500,'500 valid · 0 invalid'),
            ('AAA-1234\n'*501,0,'Check up to 500'),
            ('A'*100000,1,'0 valid · 1 invalid'),
            ('A'*100001,0,'Reduce the input to 100,000'),
            ('<B>TEXT</B>',1,'0 valid · 1 invalid')]:
            field.fill(value)
            assert rows.count()==0
            page.get_by_text('Check identifiers',exact=True).click()
            assert message in status.inner_text() and rows.count()==count
        assert '<B>TEXT</B>' in rows.first.inner_text() and not rows.locator('b').count()
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        assert sorted(requests)==sorted([f'http://127.0.0.1:{server.server_port}/'+path for path in ('','app.mjs','check.mjs','csv.mjs')]), requests
        print(width,'guard, keyboard, boundaries, literal markup, local requests passed')
        field.fill('U74999PN2010PTC135932\nU17111TZ1993PTC004480\nU01252JK2024OPC016011\nU12345ZZ2020PTC000001')
        page.get_by_text('Check identifiers',exact=True).click()
        for idx,label in enumerate(['Maharashtra','Tamil Nadu','Unverified','Unknown ZZ']):
            assert label in rows.nth(idx).inner_text()
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        if os.getenv('RC_CAPTURE'):
            page.screenshot(path=f'../../filesure-rc-{width}.png',full_page=True)
        print(width,'accessibility tree and state labels passed')
        page.close()
