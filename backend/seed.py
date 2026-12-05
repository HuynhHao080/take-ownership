"""Reset the database to the sample data and delete every order. `npm run seed`."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from app.db import reset_db  # noqa: E402

if __name__ == "__main__":
    reset_db()
    print("Database reset to seed/seed-products.json; all orders deleted.")
