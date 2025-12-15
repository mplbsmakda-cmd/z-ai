#!/bin/bash

echo "🚀 GitHub Push Script for SMK LPPMRI 2 E-Learning System"
echo "=================================================="

# Check if we're in a git repository
if [ ! -d ".git" ]; then
    echo "❌ Error: Not in a git repository"
    exit 1
fi

# Show current status
echo "📊 Current Git Status:"
git status --porcelain

echo ""
echo "🔑 Push Options:"
echo "1. Personal Access Token:"
echo "   git remote set-url origin https://<TOKEN>@github.com/mplbsmakda-cmd/z-ai.git"
echo "   git push -u origin master"
echo ""
echo "2. SSH Key:"
echo "   git remote set-url origin git@github.com:mplbsmakda-cmd/z-ai.git"
echo "   git push -u origin master"
echo ""
echo "3. GitHub CLI:"
echo "   gh auth login"
echo "   gh repo create mplbsmakda-cmd/z-ai --public --clone=false"
echo "   git push -u origin master"
echo ""

echo "📋 Repository Summary:"
echo "   Files: 31 files changed"
echo "   Lines: +3,617 / -345"
echo "   Branch: master"
echo ""

echo "🔗 Repository URL:"
echo "   https://github.com/mplbsmakda-cmd/z-ai"
echo ""

echo "✅ Ready to push! Choose one of the options above."