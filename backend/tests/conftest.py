import os
import sys
from pathlib import Path

# Tests use a database of their own, under backend/.testdb (git-ignored).
# A fixed directory is used instead of the system temp dir so the test DB
# also works in sandboxed environments that restrict writes to new
# temp directories.
_db_dir = Path(__file__).resolve().parents[1] / ".testdb"
_db_dir.mkdir(exist_ok=True)
_db = _db_dir / "test.db"
_db.unlink(missing_ok=True)  # every run starts fresh
os.environ["TO_DB"] = str(_db)

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

import pytest  # noqa: E402
from fastapi.testclient import TestClient  # noqa: E402


@pytest.fixture()
def client():
    from app.main import app

    with TestClient(app) as c:
        yield c
