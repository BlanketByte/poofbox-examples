"""Template: set APP_URL to your app and adjust the selectors."""

import os

import pytest
from playwright.sync_api import Page, expect

APP_URL = os.environ.get("APP_URL")
pytestmark = pytest.mark.skipif(not APP_URL, reason="Set APP_URL to run against your app")


def test_signup_verifies_email(page: Page, poofbox_inbox):
    page.goto(f"{APP_URL}/signup")
    page.get_by_label("Email").fill(poofbox_inbox.address)
    page.get_by_label("Password").fill("correct horse battery staple")
    page.get_by_role("button", name="Create account").click()

    email = poofbox_inbox.wait_for_email(subject="verify", timeout=90)
    page.get_by_label("Verification code").fill(email.code)
    page.get_by_role("button", name="Verify").click()
    expect(page.get_by_text("Welcome")).to_be_visible()
