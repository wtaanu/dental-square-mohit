"""Backend API tests for Dent Square landing page."""
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://smile-square.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------- Clinic info ----------
class TestClinic:
    def test_clinic_info(self, client):
        r = client.get(f"{API}/clinic", timeout=15)
        assert r.status_code == 200
        data = r.json()
        for key in ["name", "phone", "address", "hours", "rating", "review_count"]:
            assert key in data, f"missing {key}"
        assert data["name"] == "Dent Square"
        assert data["rating"] == 5.0
        assert data["review_count"] == 77
        assert "70075 21904" in data["phone"] or "070075 21904" == data["phone"]
        assert "Gomti Nagar" in data["address"]


# ---------- Contact messages ----------
class TestContact:
    def test_create_contact_minimal(self, client):
        payload = {
            "name": "TEST_User",
            "phone": "+919999999999",
            "message": "TEST_message minimal",
        }
        r = client.post(f"{API}/contact", json=payload, timeout=15)
        assert r.status_code == 200, r.text
        data = r.json()
        assert "id" in data and isinstance(data["id"], str)
        assert "created_at" in data
        assert data["name"] == payload["name"]
        assert data["phone"] == payload["phone"]
        assert data["message"] == payload["message"]
        assert "_id" not in data

    def test_create_contact_full(self, client):
        payload = {
            "name": "TEST_Full",
            "phone": "+911234567890",
            "email": "test_full@example.com",
            "service": "Dental Cleaning",
            "message": "TEST_message full",
        }
        r = client.post(f"{API}/contact", json=payload, timeout=15)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["email"] == payload["email"]
        assert data["service"] == payload["service"]

    def test_create_contact_invalid_email(self, client):
        payload = {
            "name": "TEST_BadEmail",
            "phone": "+911234567890",
            "email": "not-an-email",
            "message": "TEST_msg",
        }
        r = client.post(f"{API}/contact", json=payload, timeout=15)
        assert r.status_code == 422

    def test_create_contact_missing_name(self, client):
        payload = {"phone": "+911234567890", "message": "TEST_msg"}
        r = client.post(f"{API}/contact", json=payload, timeout=15)
        assert r.status_code == 422

    def test_create_contact_missing_message(self, client):
        payload = {"name": "TEST_NoMsg", "phone": "+911234567890"}
        r = client.post(f"{API}/contact", json=payload, timeout=15)
        assert r.status_code == 422

    def test_list_contacts_and_persistence(self, client):
        # create one and verify it appears in list
        unique_msg = "TEST_persist_marker_xyz123"
        payload = {"name": "TEST_Persist", "phone": "+919000000001", "message": unique_msg}
        c = client.post(f"{API}/contact", json=payload, timeout=15)
        assert c.status_code == 200
        r = client.get(f"{API}/contact", timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        # No _id leaks
        for item in data:
            assert "_id" not in item
            assert "id" in item
            assert "created_at" in item
        assert any(m.get("message") == unique_msg for m in data)
