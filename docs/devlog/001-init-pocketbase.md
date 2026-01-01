# 001 Init pocketbase

## Goal

Setup the pocketbase backend

## Summary

Installed pocketbase (https://pocketbase.io/)

Remove apple restrictions (https://www.reddit.com/r/pocketbase/comments/ypcsqh/need_help_pocketbase_executable_wont_run_on_an_m1/):

```bash
# Confirm that the com.apple.quarantine exists. It should output that.
xattr pocketbase

# Remove the quarantine.
xattr -d com.apple.quarantine pocketbase

# Check again. No more quarantine, I think you'd see com.apple.provenance
xattr pocketbase

# Run it.
./pocketbase serve
```

Start the server and create a superuser (`YnLqtdp7if6nkUT`)
