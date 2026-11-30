import unittest

from app import app


class TestHelloWordEndpoint(unittest.TestCase):
    """Test cases for the /helloWord endpoint."""

    def setUp(self):
        app.config["TESTING"] = True
        self.client = app.test_client()

    def test_hello_word_status_code(self):
        """GET /helloWord should return HTTP 200."""
        response = self.client.get("/helloWord")
        self.assertEqual(response.status_code, 200)

    def test_hello_word_json_response(self):
        """GET /helloWord should return JSON with the expected greeting message."""
        response = self.client.get("/helloWord")
        self.assertEqual(response.content_type, "application/json")
        self.assertEqual(response.get_json(), {"message": "Hello World"})

    def test_hello_word_method_not_allowed(self):
        """POST /helloWord should return HTTP 405 Method Not Allowed."""
        response = self.client.post("/helloWord")
        self.assertEqual(response.status_code, 405)


if __name__ == "__main__":
    unittest.main()

