import pprint
import numpy as np
from numpy import array
from django.test import TestCase

from core.models.premium import Premium


class PremiumTestCase(TestCase):
    def setUp(self):
        self.prem = Premium()
    def test_with_default_values(self):
        prems = self.prem.compute_prems(rateyield=180, adjyield=180, appryield=190, acres=100,
                      hailfire=False, prevplant=False, ql=False, ta=False, ya=False,
                      yc=False, ye=False, state=17, county=19, crop=41, croptype=16,
                      practice=3, projected_price=10.2, price_volatility_factor=11,
                      subcounty=None, expected_yield=195)
        # pp = pprint.PrettyPrinter(indent=1, width=80, compact=True)
        # pp.pprint(prems)

        expected = (
            array([[ 1.26,  1.11,  1.14],
                   [ 1.64,  1.3 ,  1.45],
                   [ 2.31,  1.61,  1.95],
                   [ 3.22,  2.04,  2.66],
                   [ 4.47,  2.72,  3.63],
                   [ 6.16,  3.55,  4.93],
                   [12.75,  7.22,  9.66],
                   [27.16, 15.59, 19.73]]),
            array([[ 5.95,  5.95,  5.95],
                   [ 9.48,  8.68,  8.16],
                   [13.16, 11.01, 11.1 ],
                   [21.4 , 15.82, 12.98],
                   [37.32, 24.84, 18.12]]),
            array([[9.02, 5.98, 5.82],
                   [8.98, 5.95, 5.78],
                   [8.93, 5.9 , 5.75],
                   [8.58, 5.58, 5.4 ],
                   [8.53, 5.58, 4.87],
                   [8.27, 5.48, 4.53],
                   [7.4 , 4.99, 4.  ],
                   [5.08, 3.5 , 2.79]]),
            array([[1000, 1000, 1000],
                   [8.56, 6.11, 5.18]]), 10.2, 195
        )

        for prem, exp in zip(prems, expected):
            self.assertTrue(np.allclose(prem, exp))
