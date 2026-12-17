# EMI Calculator – Notes

## Why do we change the data and then call `render()` / `update()`, instead of changing the page directly?
If we change the page directly in many places we can miss something and show old or wrong values. So we just change the data and call `update()` once and it updates everything together cleanly from one place.
