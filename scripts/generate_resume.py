#!/usr/bin/env python3
"""Generate Emmaculate Adiba resume PDF + PNG preview."""

from pathlib import Path

from reportlab.lib.colors import HexColor, black, white
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    HRFlowable,
    KeepTogether,
)

ROOT = Path(__file__).resolve().parents[1]
PDF_PATH = ROOT / "public" / "resume.pdf"
PNG_PATH = ROOT / "public" / "resume.png"

ACCENT = HexColor("#1a365d")
MUTED = HexColor("#4a5568")
RULE = HexColor("#2d3748")


def styles():
    return {
        "name": ParagraphStyle(
            "Name",
            fontName="Helvetica-Bold",
            fontSize=18,
            textColor=ACCENT,
            spaceAfter=4,
            alignment=1,
        ),
        "contact": ParagraphStyle(
            "Contact",
            fontName="Helvetica",
            fontSize=8.5,
            textColor=MUTED,
            alignment=1,
            spaceAfter=8,
            leading=11,
        ),
        "section": ParagraphStyle(
            "Section",
            fontName="Helvetica-Bold",
            fontSize=11,
            textColor=ACCENT,
            spaceBefore=8,
            spaceAfter=3,
        ),
        "body": ParagraphStyle(
            "Body",
            fontName="Helvetica",
            fontSize=9,
            textColor=black,
            leading=11.5,
            spaceAfter=2,
        ),
        "role": ParagraphStyle(
            "Role",
            fontName="Helvetica-Bold",
            fontSize=9.5,
            textColor=black,
            leading=12,
            spaceBefore=3,
        ),
        "meta": ParagraphStyle(
            "Meta",
            fontName="Helvetica-Oblique",
            fontSize=8.5,
            textColor=MUTED,
            leading=11,
            spaceAfter=1,
        ),
        "bullet": ParagraphStyle(
            "Bullet",
            fontName="Helvetica",
            fontSize=9,
            textColor=black,
            leading=11.5,
            leftIndent=12,
            bulletIndent=0,
            spaceAfter=1,
        ),
    }


def section(title, s):
    return [
        Paragraph(title.upper(), s["section"]),
        HRFlowable(width="100%", thickness=1, color=RULE, spaceAfter=4),
    ]


def bullets(items, s):
    return [Paragraph(f"&bull; {item}", s["bullet"]) for item in items]


def build():
    s = styles()
    doc = SimpleDocTemplate(
        str(PDF_PATH),
        pagesize=letter,
        leftMargin=0.55 * inch,
        rightMargin=0.55 * inch,
        topMargin=0.4 * inch,
        bottomMargin=0.4 * inch,
    )
    story = []

    # Header
    story.append(Paragraph("Emmaculate Weyamu Adiba", s["name"]))
    story.append(
        Paragraph(
            "Hanover, NH &nbsp;|&nbsp; 603-349-9250 &nbsp;|&nbsp; "
            "emmaculate.w.adiba.28@dartmouth.edu<br/>"
            "linkedin.com/in/Emmaculate28 &nbsp;|&nbsp; "
            "github.com/adibaemmaculate-beep &nbsp;|&nbsp; "
            "https://my-portfolio-peach-psi.vercel.app/",
            s["contact"],
        )
    )

    # Education
    story.extend(section("Education", s))
    story.append(
        Paragraph(
            "Dartmouth College, Hanover, NH &nbsp;—&nbsp; "
            "<b>B.A., Computer Science &amp; Mathematics</b> "
            "&nbsp;|&nbsp; Expected June 2028 &nbsp;|&nbsp; GPA: 3.74/4.00",
            s["body"],
        )
    )
    story.append(
        Paragraph(
            "<b>Coursework:</b> Data Structures and Algorithms, Object-Oriented Programming, "
            "Software Design and Implementation",
            s["body"],
        )
    )
    story.append(
        Paragraph(
            "<b>Honors:</b> Dartmouth King Scholar; First Year Research in Engineering "
            "Experience (FYREE) awardee",
            s["body"],
        )
    )

    # Skills
    story.extend(section("Technical Skills", s))
    story.append(
        Paragraph(
            "<b>Languages:</b> Python, Java, HTML, C &nbsp;|&nbsp; "
            "<b>Core:</b> Data Structures &amp; Algorithms, OOP, Optimization, "
            "Probability &amp; Statistics",
            s["body"],
        )
    )
    story.append(
        Paragraph(
            "<b>Tools:</b> Git/GitHub, Figma, Excel, Microsoft Office &nbsp;|&nbsp; "
            "<b>Other:</b> Tutoring, Mentoring, Data Cleaning, Analytical Problem Solving, "
            "Design Thinking",
            s["body"],
        )
    )

    # Projects — new quant projects first
    story.extend(section("Projects", s))

    story.append(
        Paragraph(
            "Strategy Backtester (Python) — "
            "<font color='#4a5568'>github.com/adibaemmaculate-beep/strategy-backtester</font>",
            s["role"],
        )
    )
    story.extend(
        bullets(
            [
                "Built a strategy-agnostic equity backtesting engine for systematic trading research",
                "Supported signal-driven strategies, portfolio simulation, and performance analytics",
                "Designed modular architecture so new strategies plug in without rewriting the engine",
            ],
            s,
        )
    )

    story.append(
        Paragraph(
            "Options Pricing Lab (Python) — "
            "<font color='#4a5568'>github.com/adibaemmaculate-beep/options-pricing-lab</font>",
            s["role"],
        )
    )
    story.extend(
        bullets(
            [
                "Implemented European options pricing comparing Black-Scholes vs Monte Carlo methods",
                "Added variance-reduction techniques to improve Monte Carlo estimate stability",
                "Validated numerical results against closed-form Black-Scholes benchmarks",
            ],
            s,
        )
    )

    story.append(Paragraph("Augmented Reality Town Planning Prototype (FYREE Project)", s["role"]))
    story.extend(
        bullets(
            [
                "Developed an AR prototype for interactive visualization of infrastructure data",
                "Translated design concepts into functional features through iterative prototyping",
                "Designed user interfaces in Figma to improve usability and interaction",
            ],
            s,
        )
    )

    story.append(Paragraph("Emergency Resource Allocator (Java)", s["role"]))
    story.extend(
        bullets(
            [
                "Engineered a decision-support system to allocate limited resources by severity and availability",
                "Implemented priority queue-based algorithms to optimize allocation under constraints",
            ],
            s,
        )
    )

    # Experience
    story.extend(section("Work Experience", s))

    story.append(
        Paragraph(
            "FYREE Intern, Thayer School of Engineering — Hanover, NH "
            "<font color='#4a5568'>(January 2025 – June 2025)</font>",
            s["role"],
        )
    )
    story.extend(
        bullets(
            [
                "Developed an AR town-planning prototype for interactive infrastructure exploration",
                "Iterated on prototypes using feedback; collaborated in a team of 5 on design and implementation",
            ],
            s,
        )
    )

    story.append(
        Paragraph(
            "Calculus Teaching Assistant, Dartmouth Academic Skills Center "
            "<font color='#4a5568'>(September 2025 – November 2025)</font>",
            s["role"],
        )
    )
    story.extend(
        bullets(
            [
                "Led structured problem-solving sessions emphasizing analytical reasoning",
                "Provided one-on-one support by diagnosing conceptual gaps and guiding solutions",
            ],
            s,
        )
    )

    story.append(
        Paragraph(
            "Dartmouth Libraries Desk Assistant "
            "<font color='#4a5568'>(December 2025 – Present)</font>",
            s["role"],
        )
    )
    story.extend(
        bullets(
            [
                "Managed front-desk operations and assisted students with academic resources",
            ],
            s,
        )
    )

    story.append(
        Paragraph(
            "Director of Technical Facilitations, STEAMINA-Ghana "
            "<font color='#4a5568'>(March 2025 – Present)</font>",
            s["role"],
        )
    )
    story.extend(
        bullets(
            [
                "Direct robotics and engineering workshops for high school students across Africa",
                "Lead building sessions, mentor facilitators, and support STEM curriculum delivery",
            ],
            s,
        )
    )

    # Leadership
    story.extend(section("Leadership", s))
    story.append(
        Paragraph(
            "<b>President &amp; Lead, African Science Academy Robotics Club</b> "
            "(August 2023 – June 2024) — Led MediBot and Eco-PowerBot projects; "
            "coordinated team engineering design.",
            s["body"],
        )
    )
    story.append(
        Paragraph(
            "<b>Academic Fellow, FYSEP</b> &amp; "
            "<b>First-Generation Student Peer Mentor, Dartmouth</b> — "
            "Mentored first-year and first-generation students on academic success and community.",
            s["body"],
        )
    )

    # Additional
    story.extend(section("Additional", s))
    story.append(
        Paragraph(
            "<b>Activities:</b> Citi Early ID Program (Technology Track), ColorStack, "
            "Dartmouth African Students Association, Women in CS &nbsp;|&nbsp; "
            "<b>Languages:</b> English, Hausa, Twi",
            s["body"],
        )
    )

    doc.build(story)
    print(f"Wrote {PDF_PATH}")


def pdf_to_png():
    """Rasterize first page via macOS qlmanage for the on-site preview."""
    import subprocess
    import shutil
    import tempfile

    out = Path(tempfile.mkdtemp())
    try:
        subprocess.run(
            ["qlmanage", "-t", "-s", "2048", "-o", str(out), str(PDF_PATH)],
            check=True,
            capture_output=True,
        )
        pngs = list(out.glob("*.png"))
        if not pngs:
            raise RuntimeError("qlmanage produced no PNG")
        shutil.copy(pngs[0], PNG_PATH)
        print(f"Wrote {PNG_PATH}")
    finally:
        shutil.rmtree(out, ignore_errors=True)


if __name__ == "__main__":
    build()
    try:
        pdf_to_png()
    except Exception as e:
        print(f"PNG preview skipped: {e}")
