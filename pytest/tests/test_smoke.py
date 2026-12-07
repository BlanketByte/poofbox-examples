"""Runs without an app: checks your token and that inboxes can be created."""


def test_creates_a_disposable_inbox(poofbox_inbox):
    assert "@" in poofbox_inbox.address
    assert "+alice@" in poofbox_inbox.tagged("alice")
