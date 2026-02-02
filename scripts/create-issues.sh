#!/bin/bash
# Create GitHub issues from quest markdown files
# Usage: ./create-issues.sh
# Requires: gh CLI authenticated

ISSUES_DIR="../issues"

# Function to extract frontmatter
extract_field() {
    local file=$1
    local field=$2
    grep "^$field:" "$file" | sed "s/$field: //" | tr -d '"'
}

# Function to extract body (everything after the frontmatter)
extract_body() {
    local file=$1
    sed -n '/^---$/,/^---$/d; p' "$file" | tail -n +2
}

echo "Creating GitHub issues from quest files..."
echo "============================================"

for file in "$ISSUES_DIR"/quest-*.md; do
    filename=$(basename "$file")
    echo "Processing: $filename"

    # Extract frontmatter fields
    title=$(extract_field "$file" "title")
    labels=$(extract_field "$file" "labels")
    milestone=$(extract_field "$file" "milestone")

    # Get the body content (skip frontmatter)
    body=$(awk '/^---$/{p++} p==2{print; next} p>1' "$file" | tail -n +2)

    echo "  Title: $title"
    echo "  Labels: $labels"
    echo "  Milestone: $milestone"

    # Create the issue
    # Uncomment the following to actually create issues:
    # gh issue create --title "$title" --body "$body" --label "$labels"

    echo "  ✓ Ready to create"
    echo ""
done

echo "============================================"
echo "To create issues, uncomment the gh issue create line"
echo "or run manually:"
echo ""
echo "  gh issue create --title \"[QUEST 1.1] First Contact\" \\"
echo "    --body-file issues/quest-1.1-first-contact.md \\"
echo "    --label \"realm:1-foundations,type:quest,difficulty:beginner\""
