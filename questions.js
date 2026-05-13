const allQuestions = [
    {
        question: "What is MS Excel mainly used for?",
        options: ["Spreadsheet", "Video Editing", "Programming", "Photo Editing"],
        answer: "Spreadsheet"
    },
    {
        question: "MS Excel files are commonly saved with extension?",
        options: [".xlsx", ".docx", ".pptx", ".txt"],
        answer: ".xlsx"
    },
    {
        question: "A workbook contains?",
        options: ["Worksheets", "Slides", "Documents", "Images"],
        answer: "Worksheets"
    },
    {
        question: "Rows are identified by?",
        options: ["Numbers", "Letters", "Symbols", "Colors"],
        answer: "Numbers"
    },
    {
        question: "Columns are identified by?",
        options: ["Letters", "Numbers", "Shapes", "Tabs"],
        answer: "Letters"
    },
    {
        question: "Intersection of row and column is called?",
        options: ["Cell", "Range", "Box", "Formula"],
        answer: "Cell"
    },
    {
        question: "Active cell means?",
        options: ["Currently selected cell", "Empty cell", "Locked cell", "Colored cell"],
        answer: "Currently selected cell"
    },
    {
        question: "Formula in Excel always starts with?",
        options: ["=", "+", "-", "*"],
        answer: "="
    },
    {
        question: "Which function adds numbers?",
        options: ["SUM", "COUNT", "MAX", "MIN"],
        answer: "SUM"
    },
    {
        question: "Which function counts numeric cells?",
        options: ["COUNT", "SUM", "AVERAGE", "IF"],
        answer: "COUNT"
    },
    {
        question: "Which function calculates average?",
        options: ["AVERAGE", "SUM", "MAX", "COUNT"],
        answer: "AVERAGE"
    },
    {
        question: "Which function finds highest value?",
        options: ["MAX", "MIN", "COUNT", "SUM"],
        answer: "MAX"
    },
    {
        question: "Which function finds lowest value?",
        options: ["MIN", "MAX", "AVERAGE", "COUNT"],
        answer: "MIN"
    },
    {
        question: "Shortcut to save workbook?",
        options: ["Ctrl + S", "Ctrl + O", "Ctrl + N", "Ctrl + P"],
        answer: "Ctrl + S"
    },
    {
        question: "Shortcut to open workbook?",
        options: ["Ctrl + O", "Ctrl + W", "Ctrl + F", "Ctrl + T"],
        answer: "Ctrl + O"
    },
    {
        question: "Shortcut to create new workbook?",
        options: ["Ctrl + N", "Ctrl + M", "Ctrl + Q", "Ctrl + B"],
        answer: "Ctrl + N"
    },
    {
        question: "Shortcut for copy?",
        options: ["Ctrl + C", "Ctrl + V", "Ctrl + X", "Ctrl + Z"],
        answer: "Ctrl + C"
    },
    {
        question: "Shortcut for paste?",
        options: ["Ctrl + V", "Ctrl + P", "Ctrl + B", "Ctrl + R"],
        answer: "Ctrl + V"
    },
    {
        question: "Shortcut for cut?",
        options: ["Ctrl + X", "Ctrl + C", "Ctrl + K", "Ctrl + H"],
        answer: "Ctrl + X"
    },
    {
        question: "Shortcut for undo?",
        options: ["Ctrl + Z", "Ctrl + Y", "Ctrl + U", "Ctrl + G"],
        answer: "Ctrl + Z"
    },
    {
        question: "Shortcut for redo?",
        options: ["Ctrl + Y", "Ctrl + Z", "Ctrl + T", "Ctrl + J"],
        answer: "Ctrl + Y"
    },
    {
        question: "Collection of cells is called?",
        options: ["Range", "Formula", "Sheet", "Workbook"],
        answer: "Range"
    },
    {
        question: "Cell A1 means?",
        options: ["Column A Row 1", "Row A Column 1", "Area 1", "Sheet 1"],
        answer: "Column A Row 1"
    },
    {
        question: "Which tab contains charts?",
        options: ["Insert", "Home", "Review", "View"],
        answer: "Insert"
    },
    {
        question: "Which tab contains formatting tools?",
        options: ["Home", "Insert", "Data", "Review"],
        answer: "Home"
    },
    {
        question: "Bold shortcut?",
        options: ["Ctrl + B", "Ctrl + I", "Ctrl + U", "Ctrl + L"],
        answer: "Ctrl + B"
    },
    {
        question: "Italic shortcut?",
        options: ["Ctrl + I", "Ctrl + B", "Ctrl + U", "Ctrl + E"],
        answer: "Ctrl + I"
    },
    {
        question: "Underline shortcut?",
        options: ["Ctrl + U", "Ctrl + I", "Ctrl + B", "Ctrl + T"],
        answer: "Ctrl + U"
    },
    {
        question: "Formula bar is used to?",
        options: ["Enter/Edit formulas", "Print sheet", "Change theme", "Insert chart"],
        answer: "Enter/Edit formulas"
    },
    {
        question: "Name box displays?",
        options: ["Cell reference", "Chart name", "Workbook title", "Sheet name"],
        answer: "Cell reference"
    },
    {
        question: "Sheet tabs are used to?",
        options: ["Switch worksheets", "Print pages", "Insert formulas", "Close file"],
        answer: "Switch worksheets"
    },
    {
        question: "Which chart shows parts of whole?",
        options: ["Pie Chart", "Bar Chart", "Line Chart", "Area Chart"],
        answer: "Pie Chart"
    },
    {
        question: "Which chart compares values vertically?",
        options: ["Column Chart", "Pie Chart", "Scatter", "Radar"],
        answer: "Column Chart"
    },
    {
        question: "Which feature arranges data alphabetically?",
        options: ["Sort", "Filter", "Merge", "Wrap"],
        answer: "Sort"
    },
    {
        question: "Filter is used to?",
        options: ["Show selected data", "Delete rows", "Format cells", "Create chart"],
        answer: "Show selected data"
    },
    {
        question: "Merge Cells means?",
        options: ["Combine cells", "Delete cells", "Split workbook", "Format chart"],
        answer: "Combine cells"
    },
    {
        question: "Wrap Text means?",
        options: ["Display text in multiple lines", "Hide text", "Delete text", "Print text"],
        answer: "Display text in multiple lines"
    },
    {
        question: "Which tab contains formulas?",
        options: ["Formulas", "Review", "Layout", "Help"],
        answer: "Formulas"
    },
    {
        question: "Which function checks condition?",
        options: ["IF", "SUM", "COUNT", "MIN"],
        answer: "IF"
    },
    {
        question: "AutoFill helps to?",
        options: ["Fill data automatically", "Delete formulas", "Print workbook", "Close Excel"],
        answer: "Fill data automatically"
    },
    {
        question: "Freeze Panes is used to?",
        options: ["Lock rows/columns visible", "Delete pane", "Insert chart", "Print titles"],
        answer: "Lock rows/columns visible"
    },
    {
        question: "Print shortcut?",
        options: ["Ctrl + P", "Ctrl + R", "Ctrl + W", "Ctrl + G"],
        answer: "Ctrl + P"
    },
    {
        question: "Which tab contains print option?",
        options: ["File", "Home", "Insert", "Review"],
        answer: "File"
    },
    {
        question: "Save As is used for?",
        options: ["Save with new name", "Print workbook", "Close file", "Open workbook"],
        answer: "Save with new name"
    },
    {
        question: "Conditional Formatting is used to?",
        options: ["Format based on rules", "Delete formatting", "Create formula", "Insert rows"],
        answer: "Format based on rules"
    },
    {
        question: "Workbook can contain multiple?",
        options: ["Sheets", "Slides", "Documents", "Folders"],
        answer: "Sheets"
    },
    {
        question: "Status bar shows?",
        options: ["Calculation summary", "Pictures", "Videos", "Comments only"],
        answer: "Calculation summary"
    },
    {
        question: "Excel belongs to?",
        options: ["Microsoft Office", "Adobe", "Oracle", "Google Chrome"],
        answer: "Microsoft Office"
    },
    {
        question: "Which key edits active cell?",
        options: ["F2", "F5", "F7", "F12"],
        answer: "F2"
    },
    {
        question: "Which shortcut selects all cells?",
        options: ["Ctrl + A", "Ctrl + T", "Ctrl + K", "Ctrl + M"],
        answer: "Ctrl + A"
    }
];
