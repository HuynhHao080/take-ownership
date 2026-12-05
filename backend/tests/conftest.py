import os
import sys
import tempfile
from pathlib import Path

# Tests use a database of their own.
_tmp = tempfile.mkdtemp(prefix="to-test-")
os.environ["TO_DB"] = str(Path(_tmp) / "test.db")

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

import pytest  # noqa: E402
from fastapi.testclient import TestClient  # noqa: E402


@pytest.fixture()
def client():
    from app.main import app

    with TestClient(app) as c:
        yield c
