#!/usr/bin/env python3
"""Legacy alias. Use verify_120_release.py for the current release."""
import runpy
from pathlib import Path
print('Delegating obsolete 110-paper test to current 120-paper release check')
runpy.run_path(str(Path(__file__).resolve().parent/'verify_120_release.py'),run_name='__main__')
