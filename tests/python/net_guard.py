"""Block urllib so data-pipeline tests cannot touch the network."""

import urllib.request


class NoNetworkMixin:
    def setUp(self):
        self._urlopen = urllib.request.urlopen

        def blocked(*args, **kwargs):
            raise AssertionError('live network is forbidden in tests: %r' % (args[:1],))

        urllib.request.urlopen = blocked
        super().setUp()

    def tearDown(self):
        urllib.request.urlopen = self._urlopen
        super().tearDown()
