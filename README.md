# Learning CI/CD - Python HelloWord API

A simple Flask API serving a single `/helloWord` endpoint with unit tests, ready for learning CI/CD pipelines.

## Run Locally

```bash
pip install -r requirements.txt
python app.py
```

Then visit `http://localhost:5000/helloWord`.

## Run Tests

```bash
python -m unittest discover -s tests -v
```

Or with pytest:

```bash
pytest -v
```

