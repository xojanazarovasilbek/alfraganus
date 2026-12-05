from django.test import SimpleTestCase


class PwaTests(SimpleTestCase):
    def test_manifest_is_available(self):
        response = self.client.get("/static/manifest.json")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.headers["Content-Type"], "application/json")

    def test_service_worker_is_available(self):
        response = self.client.get("/static/sw.js")
        self.assertEqual(response.status_code, 200)

    def test_login_page_contains_pwa_metadata(self):
        response = self.client.get("/login/")
        self.assertContains(response, 'rel="manifest"')
        self.assertContains(response, 'apple-mobile-web-app-capable')
