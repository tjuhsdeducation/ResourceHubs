/* =====================================================================
   ✏️ TUTOR GUIDE: PRECALCULUS (shown on tutor-math.html, tutors only)
   11 units that cover a standard Precalculus course (and the matching
   topics in AP Precalculus Units 1–3).
   Same format as the other tutor files (see the top of tutor-alg1.js).
   Visuals marked "PCV_..." are drawn at the bottom of this file.
   ===================================================================== */
(window.TUTOR_UNITS = window.TUTOR_UNITS || []).push(

/* ---------------- UNIT 1 ---------------- */
{ id: "pc-01", course: "Precalculus", unit: 1, title: "Functions: Domain, Transformations, Composition & Inverses", standards: "F.IF.4–9, F.BF.1–4 · AP Precalculus 1.1–1.14",
  bigIdea: "A function is a rule that gives exactly one output for each input. Precalculus is about knowing a small family of “parent” functions really well and then moving them around (shifting, stretching, flipping), combining them, and undoing them (inverses). If a student can picture the parent graph, most of the course gets easier.",
  tips: "Have the student keep a sheet of the parent graphs (y = x, x², x³, √x, |x|, 1/x, 2ˣ, log x). For any transformation problem, ask them to <b>start from the parent and change one thing at a time</b>. The rule that trips everyone up: changes <i>inside</i> the parentheses do the opposite of what they look like (f(x − 3) moves RIGHT).",
  vocab: [
    ["function", "Each input (x) has exactly one output (y). Vertical line test: if a vertical line hits the graph twice, it’s not a function."],
    ["domain / range", "Domain = all allowed x-values. Range = all y-values that come out. Watch for dividing by 0, square roots of negatives, and logs of 0 or negatives."],
    ["interval notation", "( ) means the endpoint is NOT included, [ ] means it IS included. Infinity always gets ( ). Example: x ≥ 2 → [2, ∞)."],
    ["transformation form", "y = a·f(b(x − h)) + k. h = horizontal shift, k = vertical shift, a = vertical stretch/flip, b = horizontal stretch/flip."],
    ["even / odd function", "Even: f(−x) = f(x), symmetric about the y-axis (x²). Odd: f(−x) = −f(x), symmetric about the origin (x³)."],
    ["composition f(g(x))", "Plug g(x) into f. Work inside → out: find g first, then put that answer into f."],
    ["inverse function f⁻¹", "Undoes f: if f(2) = 7, then f⁻¹(7) = 2. The graph is reflected over y = x. Only one-to-one functions have inverses (horizontal line test)."],
    ["average rate of change", "Slope between two points: [f(b) − f(a)] / (b − a)."],
    ["increasing / decreasing", "Read left to right. Give the answer as x-intervals, not y-values."]
  ],
  steps: [
    { name: "Graphing a transformation", list: ["Name the parent function.", "Write it in the form a·f(b(x − h)) + k. Factor out b if needed: f(2x − 6) = f(2(x − 3)).", "Shift horizontally by h (opposite of the sign you see inside).", "Stretch/flip: |a| > 1 taller, 0 < |a| < 1 flatter, a < 0 flips over the x-axis.", "Shift vertically by k (same sign you see).", "Check one point: plug an x into the new equation."] },
    { name: "Finding an inverse", list: ["Replace f(x) with y.", "Swap x and y.", "Solve for y.", "Replace y with f⁻¹(x).", "State any domain restriction (e.g., for √ functions)."] },
    { name: "Finding the domain", list: ["Start with all real numbers.", "Denominator? Set it ≠ 0.", "Even root? Set the inside ≥ 0.", "Log? Set the inside > 0.", "Combine the restrictions and write in interval notation."] }
  ],
  examples: [
    { q: "Describe the transformations of y = −2(x + 3)² + 5 from y = x².", steps: ["Parent: y = x².", "(x + 3) → shift LEFT 3 (opposite sign).", "−2 → vertical stretch by 2 and flip over the x-axis.", "+5 → shift UP 5.", "New vertex: (−3, 5). It opens downward."], answer: "Left 3, stretch ×2, reflect over the x-axis, up 5. Vertex (−3, 5)." },
    { q: "f(x) = 2x + 1 and g(x) = x² − 3. Find f(g(2)) and g(f(x)).", steps: ["f(g(2)): first g(2) = 4 − 3 = 1.", "Then f(1) = 2(1) + 1 = 3.", "g(f(x)): put (2x + 1) everywhere x appears in g.", "g(f(x)) = (2x + 1)² − 3 = 4x² + 4x + 1 − 3."], answer: "f(g(2)) = 3;  g(f(x)) = 4x² + 4x − 2" },
    { q: "Find the inverse of f(x) = (3x − 4)/5.", steps: ["y = (3x − 4)/5.", "Swap: x = (3y − 4)/5.", "Multiply by 5: 5x = 3y − 4.", "Add 4: 5x + 4 = 3y.", "Divide by 3: y = (5x + 4)/3."], answer: "f⁻¹(x) = (5x + 4)/3" },
    { q: "Find the domain of h(x) = √(x − 2) / (x − 5).", steps: ["Square root: x − 2 ≥ 0 → x ≥ 2.", "Denominator: x − 5 ≠ 0 → x ≠ 5.", "Combine: x ≥ 2 but skip 5."], answer: "[2, 5) ∪ (5, ∞)" }
  ],
  mistakes: [
    ["Moves f(x − 3) to the LEFT.", "“What x makes the inside zero? x − 3 = 0 at x = 3, so the graph moves right.”"],
    ["Thinks f⁻¹(x) means 1/f(x).", "“The −1 here is a label for ‘undo,’ not an exponent. f⁻¹ undoes f.”"],
    ["Composes in the wrong order.", "“f(g(x)): which function is on the inside? Do that one first.”"],
    ["Uses [ ] with ∞.", "“Can you ever actually reach infinity? Then it gets a parenthesis.”"],
    ["Gives increasing intervals as y-values.", "“Read along the x-axis. From which x to which x is it going up?”"]
  ],
  ask: ["What is the parent function?", "What does this number do to the graph: shift, stretch, or flip?", "Which function goes first in this composition?", "Can you check your inverse by plugging in a number?", "Is there anything x is NOT allowed to be?"],
  check: [
    { q: "Describe y = √(x − 4) + 1 from y = √x.", a: "Right 4, up 1" },
    { q: "f(x) = x + 2, g(x) = 3x. Find g(f(1)).", a: "g(3) = 9" },
    { q: "Inverse of f(x) = 2x − 6?", a: "f⁻¹(x) = (x + 6)/2" },
    { q: "Is f(x) = x⁴ − x² even, odd, or neither?", a: "Even (f(−x) = f(x))" }
  ],
  visual: "PCV_TRANS" },

/* ---------------- UNIT 2 ---------------- */
{ id: "pc-02", course: "Precalculus", unit: 2, title: "Polynomial Functions: End Behavior, Zeros & Division", standards: "A.APR.2–3, F.IF.7c · AP Precalculus 1.5–1.11",
  bigIdea: "A polynomial’s graph is completely shaped by two things: its leading term (which controls the ends of the graph) and its zeros (where it crosses or touches the x-axis). Division (long or synthetic) and the Rational Root Theorem are tools for finding zeros when the polynomial won’t factor easily.",
  tips: "For any graphing question, have the student answer three questions first: <b>(1) What do the ends do? (2) Where are the zeros? (3) Cross or bounce at each zero?</b> That gives a correct sketch without a calculator. A graphing calculator is a great way to check.",
  vocab: [
    ["degree", "The highest exponent. Degree n → at most n zeros and at most n − 1 turning points."],
    ["leading coefficient", "The number in front of the highest-power term."],
    ["end behavior", "Even degree: both ends the same direction. Odd degree: opposite directions. Positive leading coefficient: right end goes up."],
    ["zero / root / x-intercept", "An x-value where f(x) = 0."],
    ["multiplicity", "How many times a factor repeats. Odd multiplicity → graph crosses. Even multiplicity → graph touches and bounces."],
    ["Factor Theorem", "(x − c) is a factor ⇔ f(c) = 0."],
    ["Remainder Theorem", "When f(x) is divided by (x − c), the remainder is f(c)."],
    ["Rational Root Theorem", "Possible rational zeros = ± (factors of the constant) / (factors of the leading coefficient)."],
    ["complex conjugates", "If a + bi is a zero of a polynomial with real coefficients, so is a − bi."]
  ],
  steps: [
    { name: "Sketching a polynomial from factored form", list: ["Find the degree (add the exponents of the factors) and the sign of the leading coefficient → end behavior.", "Set each factor = 0 to find the zeros.", "Check each zero’s multiplicity: odd → cross, even → bounce.", "Find the y-intercept: plug in x = 0.", "Connect smoothly, following the end behavior."] },
    { name: "Synthetic division by (x − c)", list: ["Write c in the box and the coefficients in a row. Put 0 for any missing power!", "Bring down the first coefficient.", "Multiply by c, write under the next coefficient, add.", "Repeat to the end. The last number is the remainder.", "The other numbers are the quotient, one degree lower."] },
    { name: "Finding all zeros", list: ["List possible rational zeros (Rational Root Theorem).", "Test them (or use a graph to pick a likely one).", "When one works, divide it out with synthetic division.", "Repeat until you reach a quadratic.", "Solve the quadratic by factoring or the quadratic formula."] }
  ],
  examples: [
    { q: "Describe the end behavior and zeros of f(x) = −(x − 1)²(x + 2).", steps: ["Degree: 2 + 1 = 3 (odd). Leading coefficient: −1 (negative).", "Odd and negative: left end UP, right end DOWN.", "Zeros: x = 1 (multiplicity 2) and x = −2 (multiplicity 1).", "At x = 1: bounces. At x = −2: crosses.", "y-intercept: −(−1)²(2) = −2."], answer: "As x → −∞, f → ∞; as x → ∞, f → −∞. Bounces at 1, crosses at −2, y-int (0, −2)." },
    { q: "Divide x³ − 4x² + 5 by (x − 2) using synthetic division.", steps: ["Coefficients: 1, −4, 0, 5 (0 for the missing x term). c = 2.", "Bring down 1. 1·2 = 2 → −4 + 2 = −2.", "−2·2 = −4 → 0 + (−4) = −4.", "−4·2 = −8 → 5 + (−8) = −3 (remainder).", "Quotient: x² − 2x − 4."], answer: "x² − 2x − 4, remainder −3  (so f(2) = −3)" },
    { q: "Find all zeros of f(x) = x³ − 2x² − 5x + 6.", steps: ["Possible rational zeros: ±1, ±2, ±3, ±6.", "Test x = 1: 1 − 2 − 5 + 6 = 0 ✔.", "Synthetic division by (x − 1): 1, −1, −6 → x² − x − 6.", "Factor: (x − 3)(x + 2)."], answer: "x = 1, 3, −2" },
    { q: "Write a polynomial of least degree with real coefficients and zeros 2 and 3i.", steps: ["Complex zeros come in pairs: 3i AND −3i.", "Factors: (x − 2)(x − 3i)(x + 3i).", "(x − 3i)(x + 3i) = x² − 9i² = x² + 9.", "Multiply: (x − 2)(x² + 9)."], answer: "f(x) = x³ − 2x² + 9x − 18" }
  ],
  mistakes: [
    ["Forgets the 0 placeholder in synthetic division.", "“Is there an x² term? If not, what number holds its spot?”"],
    ["Uses −2 in the box for (x − 2).", "“What value of x makes x − 2 = 0? That goes in the box.”"],
    ["Thinks the graph always crosses at a zero.", "“What’s the multiplicity? Even powers bounce.”"],
    ["Decides end behavior from the first term written, not the highest power.", "“Which term has the biggest exponent? That one controls the ends.”"],
    ["Forgets the conjugate of a complex zero.", "“With real coefficients, complex zeros come in pairs.”"]
  ],
  ask: ["What’s the degree? Is the leading coefficient positive or negative?", "What happens to the graph at this zero: cross or bounce?", "Which number goes in the synthetic division box?", "What does the remainder tell you?", "Can you check a zero by plugging it in?"],
  check: [
    { q: "End behavior of f(x) = 3x⁴ − x?", a: "Both ends up" },
    { q: "Remainder when x³ + 1 is divided by (x + 1)?", a: "f(−1) = 0" },
    { q: "At x = 4, f(x) = (x − 4)³(x + 1). Cross or bounce?", a: "Cross (odd multiplicity), flattening as it crosses" }
  ],
  visual: "PCV_POLY" },

/* ---------------- UNIT 3 ---------------- */
{ id: "pc-03", course: "Precalculus", unit: 3, title: "Rational Functions: Asymptotes, Holes & Inequalities", standards: "F.IF.7d, A.APR.6–7 · AP Precalculus 1.7–1.10",
  bigIdea: "A rational function is a fraction of two polynomials. Its graph has special features caused by the denominator: holes (where a factor cancels) and vertical asymptotes (where the denominator is 0 and doesn’t cancel). Comparing the degrees of the top and bottom tells you what happens at the ends (the horizontal or slant asymptote).",
  tips: "The #1 rule: <b>factor the top and bottom completely FIRST</b>. Canceled factors make holes; leftover denominator factors make vertical asymptotes. Have the student organize answers in a table: holes, VA, HA/slant, x-intercepts, y-intercept.",
  vocab: [
    ["rational function", "f(x) = p(x)/q(x), where p and q are polynomials and q ≠ 0."],
    ["vertical asymptote (VA)", "x = a where the denominator is 0 after canceling. The graph shoots to ±∞."],
    ["hole (removable discontinuity)", "x = a where a factor cancels from top and bottom. Find the y-value by plugging a into the simplified function."],
    ["horizontal asymptote (HA)", "End behavior. Bottom degree bigger → y = 0. Same degree → y = ratio of leading coefficients. Top bigger → no HA."],
    ["slant (oblique) asymptote", "When the top’s degree is exactly 1 more than the bottom’s. Divide; the quotient (without remainder) is the line."],
    ["x-intercepts", "Zeros of the numerator (after canceling)."],
    ["sign chart", "A number line split at zeros and VAs, used to solve rational inequalities."]
  ],
  steps: [
    { name: "Analyzing a rational function", list: ["Factor the numerator and denominator.", "Cancel common factors → those x-values are holes.", "Set the remaining denominator = 0 → vertical asymptotes.", "Compare degrees → horizontal or slant asymptote.", "Set the remaining numerator = 0 → x-intercepts. Plug in 0 → y-intercept."] },
    { name: "Solving a rational inequality", list: ["Get 0 on one side and combine into one fraction.", "Find the zeros of the top and bottom (critical values).", "Mark them on a number line and test one x in each interval.", "Pick the intervals with the right sign.", "Never include an x that makes the denominator 0."] }
  ],
  examples: [
    { q: "Find all asymptotes and holes of f(x) = (x² − 4)/(x² − x − 2).", steps: ["Factor: (x − 2)(x + 2) / [(x − 2)(x + 1)].", "(x − 2) cancels → hole at x = 2. Simplified: (x + 2)/(x + 1).", "Hole y-value: (2 + 2)/(2 + 1) = 4/3.", "Remaining denominator x + 1 = 0 → VA x = −1.", "Degrees equal (2 and 2): HA y = 1/1 = 1."], answer: "Hole (2, 4/3); VA x = −1; HA y = 1" },
    { q: "Find the slant asymptote of f(x) = (x² + 3x + 1)/(x + 1).", steps: ["Top degree 2, bottom degree 1 → slant asymptote.", "Divide (synthetic, c = −1): 1, 3, 1 → 1, 2, remainder −1.", "Quotient: x + 2."], answer: "y = x + 2" },
    { q: "Solve (x − 3)/(x + 2) ≥ 0.", steps: ["Critical values: x = 3 (top) and x = −2 (bottom).", "Test x = −3: (−6)/(−1) = 6 > 0 ✔.", "Test x = 0: (−3)/(2) < 0 ✘.", "Test x = 4: 1/6 > 0 ✔.", "Include 3 (it makes 0) but NOT −2 (undefined)."], answer: "(−∞, −2) ∪ [3, ∞)" }
  ],
  mistakes: [
    ["Finds VAs before canceling.", "“Did anything cancel? A canceled factor is a hole, not an asymptote.”"],
    ["Says a graph can never cross a horizontal asymptote.", "“An HA describes the ENDS. In the middle, the graph can cross it.”"],
    ["Cross-multiplies an inequality.", "“If you multiply by (x + 2), what if it’s negative? Use a sign chart instead.”"],
    ["Includes the VA value in an inequality answer.", "“Can the denominator be 0? Then that endpoint gets a parenthesis.”"]
  ],
  ask: ["Have you factored the top and bottom?", "Did anything cancel? What does that make?", "Which degree is bigger, top or bottom?", "What sign does the function have on each interval?", "Where does the graph cross the x-axis?"],
  check: [
    { q: "HA of f(x) = (5x² + 1)/(2x² − 3)?", a: "y = 5/2" },
    { q: "VA of f(x) = (x + 1)/((x + 1)(x − 4))?", a: "x = 4 (and a hole at x = −1)" },
    { q: "HA of f(x) = 3x/(x² + 1)?", a: "y = 0" }
  ],
  visual: "PCV_RAT" },

/* ---------------- UNIT 4 ---------------- */
{ id: "pc-04", course: "Precalculus", unit: 4, title: "Exponential & Logarithmic Functions", standards: "F.LE.1–5, F.BF.5 · AP Precalculus 2.1–2.15",
  bigIdea: "Exponential functions grow (or decay) by the same <i>factor</i> each step, like money with interest or a population. Logarithms are the inverse: they answer “what exponent do I need?” Knowing that log<sub>b</sub>(x) = y means bʸ = x unlocks almost every problem in this unit.",
  tips: "When a student is stuck on a log, have them say it out loud as a question: log₂ 8 = “2 to what power gives 8?” For equations, the strategy is always: <b>isolate the exponential or log, then convert to the other form</b>. Remind them to check log answers, because logs of negatives or 0 don’t exist.",
  vocab: [
    ["exponential function", "f(x) = a·bˣ. b > 1: growth. 0 < b < 1: decay. HA at y = 0 (before shifts)."],
    ["growth/decay model", "A = P(1 ± r)ᵗ. r is the percent rate as a decimal."],
    ["compound interest", "A = P(1 + r/n)ⁿᵗ, where n = times compounded per year. Continuous: A = Peʳᵗ."],
    ["e", "≈ 2.718. The natural base used for continuous growth."],
    ["logarithm", "log<sub>b</sub> x = y means bʸ = x. ln x means logₑ x; log x means log₁₀ x."],
    ["product / quotient rule", "log(MN) = log M + log N;  log(M/N) = log M − log N."],
    ["power rule", "log(Mᵖ) = p·log M. This is how you bring an exponent down."],
    ["change of base", "log<sub>b</sub> x = ln x / ln b (or log x / log b). Use it for calculators."],
    ["half-life / doubling time", "Time for an amount to halve or double: A = A₀(1/2)^(t/h) or A₀·2^(t/d)."]
  ],
  steps: [
    { name: "Solving an exponential equation", list: ["Can you write both sides with the same base? If yes, set the exponents equal.", "If not, isolate the exponential part (bˣ alone).", "Take ln (or log) of both sides.", "Use the power rule to bring the exponent down.", "Solve for x and use a calculator for the decimal."] },
    { name: "Solving a log equation", list: ["Use log rules to combine into ONE log on each side (or one log = a number).", "Convert: log<sub>b</sub>(stuff) = c → stuff = bᶜ. Or if log A = log B, then A = B.", "Solve the resulting equation.", "Check: every log’s input must be positive. Throw out extraneous answers."] }
  ],
  examples: [
    { q: "Solve 3^(x + 1) = 81.", steps: ["81 = 3⁴, so rewrite: 3^(x + 1) = 3⁴.", "Same base → set exponents equal: x + 1 = 4."], answer: "x = 3" },
    { q: "Solve 5·2ˣ = 60.", steps: ["Isolate: 2ˣ = 12.", "Take ln of both sides: ln(2ˣ) = ln 12.", "Power rule: x·ln 2 = ln 12.", "x = ln 12 / ln 2."], answer: "x ≈ 3.585" },
    { q: "Solve log₂(x) + log₂(x − 2) = 3.", steps: ["Product rule: log₂[x(x − 2)] = 3.", "Convert: x(x − 2) = 2³ = 8.", "x² − 2x − 8 = 0 → (x − 4)(x + 2) = 0.", "x = 4 or x = −2.", "Check: log₂(−2) is undefined, so throw out −2."], answer: "x = 4" },
    { q: "$2,000 is invested at 4% compounded monthly. How much after 5 years?", steps: ["A = P(1 + r/n)ⁿᵗ with P = 2000, r = 0.04, n = 12, t = 5.", "A = 2000(1 + 0.04/12)⁶⁰.", "= 2000(1.003333…)⁶⁰ ≈ 2000(1.22100)."], answer: "≈ $2,442.00" }
  ],
  mistakes: [
    ["Writes log(a + b) = log a + log b.", "“The product rule is for log of a PRODUCT. There’s no rule for a sum inside a log.”"],
    ["Takes the log before isolating: ln(5·2ˣ) → 5x ln 2.", "“Get 2ˣ alone first. What’s multiplying it?”"],
    ["Keeps an extraneous solution.", "“Plug it back in. Can you take the log of a negative?”"],
    ["Uses r = 4 instead of 0.04.", "“Percent means out of 100. What is 4% as a decimal?”"],
    ["Mixes up growth factor and rate.", "“If it grows 6%, the factor is 1.06. If it decays 6%, the factor is 0.94.”"]
  ],
  ask: ["Can you say this log as a question: ‘b to what power is…’?", "Is the exponential (or log) by itself yet?", "Can both sides be written with the same base?", "Did you check that every log input is positive?", "Is this growth or decay? How do you know?"],
  check: [
    { q: "Evaluate log₃ 81.", a: "4" },
    { q: "Expand ln(x³/y).", a: "3 ln x − ln y" },
    { q: "Solve eˣ = 10.", a: "x = ln 10 ≈ 2.303" },
    { q: "Is y = 4(0.85)ˣ growth or decay? Rate?", a: "Decay, 15% per step" }
  ],
  visual: "PCV_EXPLOG" },

/* ---------------- UNIT 5 ---------------- */
{ id: "pc-05", course: "Precalculus", unit: 5, title: "Trigonometry Basics: Radians, the Unit Circle & Right Triangles", standards: "F.TF.1–3, G.SRT.6–8 · AP Precalculus 3.1–3.4",
  bigIdea: "Trig connects angles to lengths. In a right triangle, sine, cosine, and tangent are ratios of sides (SOH-CAH-TOA). On the unit circle (radius 1), the point at any angle is (cos θ, sin θ), which lets us find trig values for ANY angle, not just ones inside a triangle. Radians measure angles by arc length: a full circle is 2π radians.",
  tips: "Don’t make the student memorize the whole unit circle at once. Teach them to <b>build it</b>: know the first-quadrant values (30°, 45°, 60°), then use reference angles and the quadrant to get the signs (“All Students Take Calculus”: All positive in QI, Sine in QII, Tangent in QIII, Cosine in QIV). Make sure the calculator is in the right mode (degree vs. radian)!",
  vocab: [
    ["radian", "The angle where the arc length equals the radius. 180° = π radians."],
    ["converting", "Degrees → radians: × π/180. Radians → degrees: × 180/π."],
    ["SOH-CAH-TOA", "sin = opposite/hypotenuse, cos = adjacent/hypotenuse, tan = opposite/adjacent."],
    ["unit circle", "Circle of radius 1. The point at angle θ is (cos θ, sin θ). tan θ = sin θ / cos θ."],
    ["reference angle", "The acute angle between the terminal side and the x-axis. Use it to find values in any quadrant."],
    ["coterminal angles", "Angles that end in the same place. Add or subtract 360° (or 2π)."],
    ["reciprocal functions", "csc = 1/sin, sec = 1/cos, cot = 1/tan."],
    ["special triangles", "30-60-90: sides 1, √3, 2. 45-45-90: sides 1, 1, √2."],
    ["arc length / sector area", "s = rθ;  A = ½r²θ (θ in radians)."]
  ],
  steps: [
    { name: "Finding an exact trig value (unit circle)", list: ["Draw the angle. Which quadrant does it end in?", "Find the reference angle.", "Use the first-quadrant value for the reference angle (from the 30/45/60 values).", "Attach the sign for that quadrant (ASTC).", "For csc, sec, cot, flip the answer."] },
    { name: "Solving a right triangle", list: ["Label the sides relative to the given angle: opposite, adjacent, hypotenuse.", "Pick the ratio that uses the side you know and the side you want.", "Set up the equation and solve (multiply or divide).", "For a missing angle, use the inverse: θ = sin⁻¹(opp/hyp), etc.", "Check: the hypotenuse is the longest side."] }
  ],
  examples: [
    { q: "Convert 150° to radians and 5π/4 to degrees.", steps: ["150 × π/180 = 150π/180.", "Simplify: 5π/6.", "5π/4 × 180/π = 900/4."], answer: "150° = 5π/6;  5π/4 = 225°" },
    { q: "Find the exact value of cos(2π/3).", steps: ["2π/3 = 120°, which is in Quadrant II.", "Reference angle: 180° − 120° = 60°.", "cos 60° = 1/2.", "Cosine is negative in QII."], answer: "cos(2π/3) = −1/2" },
    { q: "A ladder makes a 70° angle with the ground and reaches 12 ft up a wall. How long is the ladder?", steps: ["12 ft is OPPOSITE the 70° angle; the ladder is the HYPOTENUSE.", "Opposite and hypotenuse → sine.", "sin 70° = 12/L → L = 12 / sin 70°.", "L = 12 / 0.9397."], answer: "≈ 12.8 ft" },
    { q: "Find the arc length of a sector with r = 6 cm and θ = 40°.", steps: ["Convert: 40° = 40π/180 = 2π/9.", "s = rθ = 6 · 2π/9 = 12π/9 = 4π/3."], answer: "4π/3 ≈ 4.19 cm" }
  ],
  mistakes: [
    ["Calculator is in degree mode for a radian problem (or the reverse).", "“Check the mode. Does sin(30) give 0.5? Then you’re in degrees.”"],
    ["Gets the right value but the wrong sign.", "“Which quadrant is this angle in? Is x (cosine) positive or negative there?”"],
    ["Mixes up opposite and adjacent.", "“Put your finger on the angle. Which side is touching it (not the hypotenuse)?”"],
    ["Uses degrees in s = rθ.", "“This formula only works in radians. Convert first.”"],
    ["Thinks sin⁻¹ x = 1/sin x.", "“sin⁻¹ gives you an ANGLE. csc x is 1/sin x.”"]
  ],
  ask: ["Which quadrant is the angle in?", "What’s the reference angle?", "Which side is opposite? Adjacent?", "Which ratio uses the sides you have?", "Is your calculator in the right mode?"],
  check: [
    { q: "sin(7π/6) = ?", a: "−1/2" },
    { q: "tan(π/4) = ?", a: "1" },
    { q: "Convert 3π/2 to degrees.", a: "270°" },
    { q: "Point on the unit circle at 90°?", a: "(0, 1)" }
  ],
  visual: "PCV_UNIT" },

/* ---------------- UNIT 6 ---------------- */
{ id: "pc-06", course: "Precalculus", unit: 6, title: "Graphs of Trig Functions & Inverse Trig", standards: "F.TF.5–7, F.IF.7e · AP Precalculus 3.5–3.9",
  bigIdea: "Sine and cosine make waves that repeat forever. Every sinusoid can be described by four numbers: amplitude (height), period (length of one cycle), phase shift (left/right), and midline (up/down). Inverse trig functions undo sine, cosine, and tangent, but only on a restricted part of the graph so they give one answer.",
  tips: "Have the student write the form <b>y = A sin(B(x − C)) + D</b> and label each letter. Then graph using the “five key points” (start, quarter, half, three-quarter, end of one cycle). The most common error is forgetting to factor B out before reading the phase shift.",
  vocab: [
    ["amplitude", "|A|: distance from the midline to a max. (max − min)/2."],
    ["period", "Length of one cycle: 2π/|B| for sin and cos, π/|B| for tan."],
    ["phase shift", "C in y = A sin(B(x − C)) + D. Horizontal shift."],
    ["midline", "y = D. The horizontal line through the middle of the wave: (max + min)/2."],
    ["frequency", "Cycles per unit = 1/period."],
    ["sinusoidal model", "Using sine/cosine for repeating things: tides, Ferris wheels, daylight hours, temperature."],
    ["tangent graph", "Period π, vertical asymptotes where cos x = 0 (x = π/2 + kπ)."],
    ["inverse trig ranges", "sin⁻¹: [−π/2, π/2]; cos⁻¹: [0, π]; tan⁻¹: (−π/2, π/2)."]
  ],
  steps: [
    { name: "Graphing y = A sin(B(x − C)) + D", list: ["Midline y = D. Draw it dashed.", "Amplitude |A|: max = D + |A|, min = D − |A|.", "Period = 2π/B. Divide it into 4 equal steps.", "Start the cycle at x = C (the phase shift).", "Sine starts at the midline going up (if A > 0); cosine starts at a max. Plot the 5 key points and connect."] },
    { name: "Writing a sinusoidal model from a situation", list: ["Find max and min. D = (max + min)/2, A = (max − min)/2.", "Find the period (time for one full cycle). B = 2π/period.", "Decide where the cycle starts: at a max → use cos; at the midline going up → use sin; at a min → use −cos.", "Set C to that starting time.", "Check one point with the model."] }
  ],
  examples: [
    { q: "Find the amplitude, period, phase shift, and midline of y = 3 sin(2x − π) + 1.", steps: ["Factor B out: 3 sin(2(x − π/2)) + 1.", "A = 3 → amplitude 3.", "B = 2 → period = 2π/2 = π.", "C = π/2 → shift right π/2.", "D = 1 → midline y = 1."], answer: "Amp 3, period π, right π/2, midline y = 1 (max 4, min −2)" },
    { q: "A Ferris wheel is 50 m across, its center is 30 m high, and it turns once every 8 minutes. A rider starts at the TOP. Write h(t).", steps: ["Midline D = 30. Amplitude A = 25 (the radius).", "Period 8 → B = 2π/8 = π/4.", "Starts at the max → cosine with no shift.", "h(t) = 25 cos(πt/4) + 30.", "Check t = 0: 25(1) + 30 = 55 m, the top ✔."], answer: "h(t) = 25 cos(πt/4) + 30" },
    { q: "Evaluate sin⁻¹(−√3/2) and cos⁻¹(−1/2).", steps: ["sin⁻¹ must be in [−π/2, π/2]. sin θ = −√3/2 at θ = −π/3.", "cos⁻¹ must be in [0, π]. cos θ = −1/2 at θ = 2π/3."], answer: "−π/3 and 2π/3" }
  ],
  mistakes: [
    ["Reads the phase shift as π in sin(2x − π).", "“Factor out the 2 first. 2(x − π/2). Now what’s the shift?”"],
    ["Uses period = B instead of 2π/B.", "“If B = 1, the period is 2π. What happens when B gets bigger?”"],
    ["Gives sin⁻¹(−1/2) = 7π/6.", "“What outputs is sin⁻¹ allowed to give? Only −π/2 to π/2.”"],
    ["Uses the full height (max − min) as the amplitude.", "“Amplitude is from the middle to the top: half the height.”"]
  ],
  ask: ["Where is the midline?", "How long is one full cycle?", "Did you factor out B before reading the shift?", "Does the situation start at a max, min, or middle?", "What range is this inverse trig function allowed to give?"],
  check: [
    { q: "Period of y = cos(4x)?", a: "π/2" },
    { q: "Amplitude and midline of y = −2 sin x + 5?", a: "Amp 2, midline y = 5" },
    { q: "tan⁻¹(1) = ?", a: "π/4" }
  ],
  visual: "PCV_SIN" },

/* ---------------- UNIT 7 ---------------- */
{ id: "pc-07", course: "Precalculus", unit: 7, title: "Trig Identities & Equations", standards: "F.TF.8–9 · AP Precalculus 3.10–3.12",
  bigIdea: "Identities are trig equations that are ALWAYS true, like sin²x + cos²x = 1. They let you rewrite expressions into simpler or more useful forms. Trig equations are true only for certain angles, and because trig repeats, they usually have many solutions: find them in one cycle, then add the period.",
  tips: "For proofs, coach the student to <b>work on ONE side only</b> (usually the messier side) and try these moves in order: rewrite everything in sin and cos, combine fractions, factor, use a Pythagorean identity. For equations, remind them: don’t divide by a trig function (you lose solutions). Factor instead.",
  vocab: [
    ["Pythagorean identities", "sin²x + cos²x = 1;  1 + tan²x = sec²x;  1 + cot²x = csc²x."],
    ["quotient identities", "tan x = sin x / cos x;  cot x = cos x / sin x."],
    ["even/odd identities", "cos(−x) = cos x (even); sin(−x) = −sin x and tan(−x) = −tan x (odd)."],
    ["sum/difference", "sin(A ± B) = sin A cos B ± cos A sin B;  cos(A ± B) = cos A cos B ∓ sin A sin B."],
    ["double angle", "sin 2x = 2 sin x cos x;  cos 2x = cos²x − sin²x = 2cos²x − 1 = 1 − 2sin²x."],
    ["general solution", "All solutions: add 2πk (sin, cos) or πk (tan), where k is any integer."],
    ["interval [0, 2π)", "One full trip around the circle. Include 0, don’t include 2π."]
  ],
  steps: [
    { name: "Verifying an identity", list: ["Pick the more complicated side to work on.", "Rewrite tan, sec, csc, cot in terms of sin and cos.", "Combine fractions over a common denominator, or split one fraction into two.", "Factor and look for sin²x + cos²x.", "Keep going until it matches the other side exactly. Don’t move terms across the = sign."] },
    { name: "Solving a trig equation on [0, 2π)", list: ["Get all terms on one side = 0.", "If it’s quadratic in sin or cos, factor it like x² − x − 2.", "Set each factor = 0 and isolate the trig function.", "Use the unit circle to find ALL angles in [0, 2π) for each.", "If the angle is 2x or 3x, solve for the angle first over a bigger interval, then divide."] }
  ],
  examples: [
    { q: "Verify: sec x − cos x = sin x tan x.", steps: ["Work on the left: 1/cos x − cos x.", "Common denominator: (1 − cos²x)/cos x.", "Pythagorean identity: 1 − cos²x = sin²x → sin²x/cos x.", "Split: sin x · (sin x / cos x) = sin x tan x ✔."], answer: "Left side becomes sin x tan x." },
    { q: "Solve 2 sin²x − sin x − 1 = 0 on [0, 2π).", steps: ["Factor like 2u² − u − 1: (2 sin x + 1)(sin x − 1) = 0.", "sin x = −1/2 → x = 7π/6, 11π/6.", "sin x = 1 → x = π/2."], answer: "x = π/2, 7π/6, 11π/6" },
    { q: "Find the exact value of cos 75°.", steps: ["75° = 45° + 30°.", "cos(A + B) = cos A cos B − sin A sin B.", "= (√2/2)(√3/2) − (√2/2)(1/2).", "= (√6 − √2)/4."], answer: "(√6 − √2)/4" },
    { q: "Solve 2 cos(2x) = 1 on [0, 2π).", steps: ["cos(2x) = 1/2.", "Since x is in [0, 2π), 2x is in [0, 4π).", "cos θ = 1/2 at θ = π/3, 5π/3, 7π/3, 11π/3.", "Divide by 2: x = π/6, 5π/6, 7π/6, 11π/6."], answer: "x = π/6, 5π/6, 7π/6, 11π/6" }
  ],
  mistakes: [
    ["Divides both sides by sin x.", "“What if sin x = 0? You’d lose those answers. Factor out sin x instead.”"],
    ["Writes sin(A + B) = sin A + sin B.", "“Try A = B = 90°. Does sin 180° = 2? Use the sum formula.”"],
    ["Finds only one angle per value.", "“Sine is positive in two quadrants. Where else does sin x = 1/2?”"],
    ["Works both sides of an identity at once like an equation.", "“We’re proving they’re equal, so we can’t assume it. Change just one side.”"],
    ["Forgets to double the interval for 2x.", "“If x goes around once, how many times does 2x go around?”"]
  ],
  ask: ["Can you rewrite everything in sin and cos?", "Does this look like a quadratic you could factor?", "Where else on the unit circle does this value happen?", "Which identity has sin² or cos² in it?", "What interval does the angle 2x live in?"],
  check: [
    { q: "Simplify (1 − sin²x)/cos x.", a: "cos x" },
    { q: "Solve tan x = −1 on [0, 2π).", a: "3π/4, 7π/4" },
    { q: "sin 2x in terms of sin x and cos x?", a: "2 sin x cos x" }
  ],
  visual: "PCV_ID" },

/* ---------------- UNIT 8 ---------------- */
{ id: "pc-08", course: "Precalculus", unit: 8, title: "Law of Sines, Law of Cosines & Triangle Area", standards: "G.SRT.9–11",
  bigIdea: "SOH-CAH-TOA only works for right triangles. The Law of Sines and Law of Cosines solve ANY triangle. The trick is choosing the right one based on what you’re given.",
  tips: "Have the student label the triangle with <b>capital letters for angles and the matching lowercase letter for the side across from each one</b>. Then decide: do I know a full “pair” (an angle and its opposite side)? → Law of Sines. No pair (SSS or SAS)? → Law of Cosines.",
  vocab: [
    ["Law of Sines", "a/sin A = b/sin B = c/sin C. Use with AAS, ASA, or SSA."],
    ["Law of Cosines", "c² = a² + b² − 2ab cos C. Use with SAS or SSS."],
    ["ambiguous case (SSA)", "Given two sides and an angle NOT between them: there could be 0, 1, or 2 triangles."],
    ["area (SAS)", "Area = ½ab sin C (two sides and the angle between them)."],
    ["Heron’s formula", "s = (a + b + c)/2; Area = √[s(s − a)(s − b)(s − c)]."],
    ["angle sum", "A + B + C = 180°."]
  ],
  steps: [
    { name: "Choosing the method", list: ["Label the triangle (A across from a, etc.).", "Know an angle and its opposite side? → Law of Sines.", "Know 3 sides (SSS) or 2 sides and the angle between (SAS)? → Law of Cosines.", "After one angle is found, use 180° for the third angle.", "Check: the biggest side is across from the biggest angle."] },
    { name: "SSA ambiguous case", list: ["Use the Law of Sines to find sin B.", "If sin B > 1 → no triangle.", "Otherwise B₁ = sin⁻¹(…) and B₂ = 180° − B₁.", "Check if A + B₂ < 180°. If yes, there are two triangles; solve both."] }
  ],
  examples: [
    { q: "In △ABC, A = 40°, B = 65°, a = 12. Find b.", steps: ["Known pair: A and a → Law of Sines.", "12/sin 40° = b/sin 65°.", "b = 12 · sin 65° / sin 40°.", "b = 12(0.9063)/0.6428."], answer: "b ≈ 16.9" },
    { q: "a = 8, b = 11, C = 52°. Find c.", steps: ["SAS (angle between the two sides) → Law of Cosines.", "c² = 8² + 11² − 2(8)(11) cos 52°.", "c² = 64 + 121 − 176(0.6157) = 185 − 108.36 = 76.64.", "c = √76.64."], answer: "c ≈ 8.75" },
    { q: "Find the area of a triangle with sides 7 and 10 and an included angle of 30°.", steps: ["Area = ½ab sin C.", "= ½(7)(10) sin 30° = 35(0.5)."], answer: "17.5 square units" }
  ],
  mistakes: [
    ["Uses the Law of Sines without a matching pair.", "“Do you know an angle AND the side across from it?”"],
    ["Computes (a² + b² − 2ab) · cos C.", "“Order of operations: multiply 2ab cos C first, then subtract.”"],
    ["Misses the second triangle in SSA.", "“Sine is positive in Quadrant II too. Could 180° minus that angle also work?”"],
    ["Calculator in radian mode.", "“These angles are in degrees. Check your mode.”"]
  ],
  ask: ["Which angle is across from which side?", "Do you have a full pair?", "Is the angle you know between the two sides?", "Does the biggest side face the biggest angle?", "Could there be a second triangle?"],
  check: [
    { q: "SSS given. Which law first?", a: "Law of Cosines" },
    { q: "A = 30°, a = 5, B = 90°. Find b.", a: "b = 10" },
    { q: "Area with sides 6, 6 and included 90°?", a: "18" }
  ],
  visual: "PCV_TRI" },

/* ---------------- UNIT 9 ---------------- */
{ id: "pc-09", course: "Precalculus", unit: 9, title: "Vectors, Polar Coordinates & Complex Numbers", standards: "N.VM.1–5, N.CN.4–6 · AP Precalculus 3.13–3.15",
  bigIdea: "Some quantities need a size AND a direction (velocity, force). Vectors handle that. Polar coordinates describe a point by its distance from the origin and its angle, instead of x and y. Complex numbers can also be written in polar (trig) form, which makes multiplying and raising to powers much easier.",
  tips: "Everything in this unit is one idea: <b>converting between “x and y” and “distance and angle.”</b> The same two formulas do it every time: x = r cos θ, y = r sin θ, and r = √(x² + y²), tan θ = y/x. Have the student sketch the point to pick the right quadrant for θ.",
  vocab: [
    ["vector", "A quantity with magnitude (length) and direction. Written ⟨a, b⟩ or ai + bj."],
    ["magnitude", "|v| = √(a² + b²)."],
    ["unit vector", "Length 1 in the same direction: v / |v|."],
    ["component form", "v = ⟨|v| cos θ, |v| sin θ⟩."],
    ["dot product", "⟨a, b⟩·⟨c, d⟩ = ac + bd. If it’s 0, the vectors are perpendicular. cos θ = (u·v)/(|u||v|)."],
    ["polar coordinates", "(r, θ): distance r from the origin at angle θ."],
    ["polar ↔ rectangular", "x = r cos θ, y = r sin θ;  r² = x² + y², tan θ = y/x."],
    ["complex polar form", "a + bi = r(cos θ + i sin θ)."],
    ["De Moivre’s Theorem", "[r(cos θ + i sin θ)]ⁿ = rⁿ(cos nθ + i sin nθ)."]
  ],
  steps: [
    { name: "Rectangular (x, y) → polar (r, θ)", list: ["r = √(x² + y²).", "Find the reference angle: tan⁻¹|y/x|.", "Sketch the point to see the quadrant.", "Adjust θ for the quadrant (QII: 180° − ref, QIII: 180° + ref, QIV: 360° − ref)."] },
    { name: "Adding vectors given magnitude and direction", list: ["Break each vector into components: ⟨|v| cos θ, |v| sin θ⟩.", "Add the x parts and add the y parts.", "Magnitude of the result: √(x² + y²).", "Direction: tan⁻¹(y/x), adjusted for the quadrant."] }
  ],
  examples: [
    { q: "u = ⟨3, −4⟩, v = ⟨−1, 2⟩. Find 2u + v and |u|.", steps: ["2u = ⟨6, −8⟩.", "2u + v = ⟨6 − 1, −8 + 2⟩ = ⟨5, −6⟩.", "|u| = √(9 + 16) = √25."], answer: "2u + v = ⟨5, −6⟩;  |u| = 5" },
    { q: "Convert (−2, 2√3) to polar coordinates.", steps: ["r = √(4 + 12) = √16 = 4.", "Reference angle: tan⁻¹(2√3/2) = tan⁻¹(√3) = 60°.", "x < 0, y > 0 → Quadrant II.", "θ = 180° − 60° = 120° (2π/3)."], answer: "(4, 2π/3)" },
    { q: "A plane flies 300 mph at a heading of 30° (from the +x-axis) with a 40 mph wind blowing at 90°. Find the resultant speed.", steps: ["Plane: ⟨300 cos 30°, 300 sin 30°⟩ = ⟨259.8, 150⟩.", "Wind: ⟨0, 40⟩.", "Sum: ⟨259.8, 190⟩.", "Speed: √(259.8² + 190²) = √(67,496 + 36,100)."], answer: "≈ 321.9 mph" },
    { q: "Use De Moivre’s Theorem to find (1 + i)⁴.", steps: ["1 + i: r = √2, θ = π/4.", "(√2)⁴ = 4; 4 · π/4 = π.", "4(cos π + i sin π) = 4(−1 + 0i)."], answer: "−4" }
  ],
  mistakes: [
    ["Uses tan⁻¹(y/x) without checking the quadrant.", "“Sketch the point. Which quadrant is it in? Does your angle land there?”"],
    ["Adds magnitudes of vectors directly (300 + 40).", "“They point in different directions. Break them into x and y parts first.”"],
    ["Uses a degree angle in radian mode.", "“Check your calculator mode.”"],
    ["Multiplies the angle by n in De Moivre but forgets to raise r to n.", "“Both parts change: rⁿ AND nθ.”"]
  ],
  ask: ["Can you sketch the point or vector?", "Which quadrant is it in?", "What are the x and y components?", "Are you finding a length or an angle?", "Is the dot product zero? What would that mean?"],
  check: [
    { q: "Magnitude of ⟨5, 12⟩?", a: "13" },
    { q: "Polar (2, π/2) in rectangular?", a: "(0, 2)" },
    { q: "Are ⟨2, 3⟩ and ⟨3, −2⟩ perpendicular?", a: "Yes, dot product = 6 − 6 = 0" }
  ],
  visual: "PCV_POLAR" },

/* ---------------- UNIT 10 ---------------- */
{ id: "pc-10", course: "Precalculus", unit: 10, title: "Conic Sections: Parabolas, Circles, Ellipses & Hyperbolas", standards: "G.GPE.1–3",
  bigIdea: "Conics are the shapes you get by slicing a cone: circles, ellipses, parabolas, and hyperbolas. Each one has a standard equation, and the skill is reading the center, size, and direction right from the equation. When the equation isn’t in standard form, completing the square gets it there.",
  tips: "Teach a quick ID test from the general form Ax² + Cy² + … : <b>only one squared term → parabola; same coefficient and sign → circle; different coefficients, same sign → ellipse; opposite signs → hyperbola.</b> Then complete the square to get the standard form.",
  vocab: [
    ["circle", "(x − h)² + (y − k)² = r². Center (h, k), radius r."],
    ["parabola", "(x − h)² = 4p(y − k) opens up/down; (y − k)² = 4p(x − h) opens right/left. Vertex (h, k); focus is p units from the vertex; directrix is p units the other way."],
    ["ellipse", "(x − h)²/a² + (y − k)²/b² = 1. The bigger denominator is under the major-axis direction. c² = a² − b² (a > b)."],
    ["hyperbola", "(x − h)²/a² − (y − k)²/b² = 1 opens left/right (the positive term tells you). c² = a² + b². Asymptotes: y − k = ±(b/a)(x − h)."],
    ["foci", "Special points inside the curve, c units from the center."],
    ["vertices", "Endpoints of the major axis (ellipse) or the turning points (hyperbola), a units from the center."],
    ["completing the square", "x² + 6x → (x + 3)² − 9. Half the middle coefficient, squared."]
  ],
  steps: [
    { name: "Converting to standard form", list: ["Group x terms and y terms; move the constant to the right.", "Factor out any coefficient in front of x² or y².", "Complete the square for x and for y (add the same amounts to the right side, times any factored coefficient).", "Divide so the right side is 1 (ellipse/hyperbola).", "Read off center, a, b, and find c."] }
  ],
  examples: [
    { q: "Find the center and radius: x² + y² − 6x + 4y − 3 = 0.", steps: ["Group: (x² − 6x) + (y² + 4y) = 3.", "Complete: (x² − 6x + 9) + (y² + 4y + 4) = 3 + 9 + 4.", "(x − 3)² + (y + 2)² = 16."], answer: "Center (3, −2), radius 4" },
    { q: "For x²/25 + y²/9 = 1, find the vertices and foci.", steps: ["Ellipse; 25 > 9 and 25 is under x → horizontal major axis.", "a = 5, b = 3.", "c² = 25 − 9 = 16 → c = 4.", "Vertices (±5, 0); foci (±4, 0)."], answer: "Vertices (±5, 0); foci (±4, 0)" },
    { q: "For y²/16 − x²/9 = 1, find the vertices and asymptotes.", steps: ["Hyperbola; the y² term is positive → opens up/down.", "a² = 16 (under y), b² = 9 → a = 4, b = 3.", "Vertices (0, ±4).", "Asymptotes for a vertical hyperbola: y = ±(a/b)x = ±(4/3)x."], answer: "Vertices (0, ±4); asymptotes y = ±(4/3)x" }
  ],
  mistakes: [
    ["Forgets to add to the right side when completing the square.", "“You added 9 to the left. What must you do to the right?”"],
    ["Reads the center (x + 2)² as h = 2.", "“(x − h): what number makes x + 2 = 0?”"],
    ["Uses c² = a² + b² for an ellipse.", "“Ellipse: subtract (c² = a² − b²). Hyperbola: add.”"],
    ["Uses r² as the radius.", "“The right side is r². Take the square root.”"]
  ],
  ask: ["Which conic is it? How can you tell?", "What number do you add to complete the square?", "Which denominator is bigger (or which term is positive)?", "Is this ellipse or hyperbola: add or subtract for c?", "Can you sketch it from the center?"],
  check: [
    { q: "Identify: 4x² + 9y² = 36.", a: "Ellipse" },
    { q: "Center of (x + 1)² + (y − 5)² = 7?", a: "(−1, 5), radius √7" },
    { q: "Identify: y = x² − 4x + 1.", a: "Parabola (only one squared term)" }
  ],
  visual: "PCV_CONIC" },

/* ---------------- UNIT 11 ---------------- */
{ id: "pc-11", course: "Precalculus", unit: 11, title: "Sequences, Series & an Introduction to Limits", standards: "F.BF.2, F.LE.2, A.SSE.4",
  bigIdea: "A sequence is a list of numbers that follows a pattern; a series is the sum of those numbers. Arithmetic sequences add the same amount each time, and geometric sequences multiply by the same amount. Some infinite geometric series actually add up to a finite number, and that idea, getting closer and closer to a value, is the start of limits and calculus.",
  tips: "First question every time: <b>“Do we add or multiply to get the next term?”</b> Subtract neighbors (same difference → arithmetic) or divide neighbors (same ratio → geometric). Then choose the matching formula. Writing n, a₁, d (or r) before plugging in prevents most errors.",
  vocab: [
    ["arithmetic sequence", "Add d each time. aₙ = a₁ + (n − 1)d."],
    ["geometric sequence", "Multiply by r each time. aₙ = a₁·rⁿ⁻¹."],
    ["arithmetic series", "Sₙ = n(a₁ + aₙ)/2."],
    ["geometric series", "Sₙ = a₁(1 − rⁿ)/(1 − r)."],
    ["infinite geometric series", "If |r| < 1, S = a₁/(1 − r). If |r| ≥ 1, it has no sum (diverges)."],
    ["sigma notation", "Σ from k = 1 to n of (formula) means: plug in k = 1, 2, …, n and add."],
    ["recursive formula", "Defines each term using the one before: aₙ = aₙ₋₁ + 4, a₁ = 3."],
    ["limit", "The value a sequence or function approaches. lim<sub>n→∞</sub> 1/n = 0."]
  ],
  steps: [
    { name: "Working any sequence/series problem", list: ["Arithmetic or geometric? Check differences and ratios.", "Write a₁, d or r, and n.", "Want a single term? Use the aₙ formula.", "Want a sum? Use the Sₙ formula (or S = a₁/(1 − r) for infinite geometric with |r| < 1).", "For sigma notation, write the first 2–3 terms to see the pattern."] },
    { name: "Limits at infinity of rational functions", list: ["Compare degrees of top and bottom.", "Bottom bigger → limit is 0.", "Same degree → limit is the ratio of leading coefficients.", "Top bigger → limit is ±∞ (does not exist)."] }
  ],
  examples: [
    { q: "Find the 20th term of 7, 11, 15, 19, …", steps: ["Differences: 4, 4, 4 → arithmetic, d = 4.", "a₂₀ = 7 + (20 − 1)(4) = 7 + 76."], answer: "83" },
    { q: "Find the sum of the first 8 terms of 3, 6, 12, 24, …", steps: ["Ratios: 2, 2, 2 → geometric, r = 2.", "S₈ = 3(1 − 2⁸)/(1 − 2).", "= 3(1 − 256)/(−1) = 3(255)."], answer: "765" },
    { q: "Find the sum: 12 + 4 + 4/3 + 4/9 + …", steps: ["r = 4/12 = 1/3. |r| < 1, so the infinite sum exists.", "S = 12/(1 − 1/3) = 12/(2/3)."], answer: "18" },
    { q: "Evaluate lim<sub>x→∞</sub> (3x² − 5)/(6x² + x).", steps: ["Degrees are equal (2 and 2).", "Ratio of leading coefficients: 3/6."], answer: "1/2" }
  ],
  mistakes: [
    ["Uses aₙ = a₁ + nd.", "“For the 1st term, how many times have we added d? Zero. So it’s (n − 1).”"],
    ["Finds an infinite sum when |r| ≥ 1.", "“If you keep multiplying by 2, do the terms get smaller? Can the sum settle down?”"],
    ["Uses r = 3 for 12, 4, 4/3 …", "“Divide a term by the one BEFORE it: 4 ÷ 12.”"],
    ["Mixes up a term and a sum.", "“Does the question want one number in the list, or the total?”"]
  ],
  ask: ["Do you add or multiply to get the next term?", "What are a₁, d (or r), and n?", "Is the question asking for a term or a sum?", "Is |r| less than 1?", "Can you write out the first three terms?"],
  check: [
    { q: "Next term: 2, −6, 18, …?", a: "−54 (r = −3)" },
    { q: "Σ from k = 1 to 4 of 2k?", a: "2 + 4 + 6 + 8 = 20" },
    { q: "Sum of 1 + 1/2 + 1/4 + …?", a: "2" }
  ],
  visual: "PCV_SEQ" }
);

/* ===== Precalculus visuals ===== */
(function () {
  const G = window.TGA; if (!G) return;
  const t = (x, y, s, o) => `<text x="${x}" y="${y}" font-size="${(o && o.fs) || 12}" text-anchor="${(o && o.a) || "middle"}" font-weight="${o && o.b ? 700 : 400}" fill="${(o && o.c) || "#333"}">${s}</text>`;
  const note = s => `<p style="text-align:center;margin:6px 0 0;font-size:.9rem">${s}</p>`;
  const svg = (w, h, inner, alt) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" role="img" aria-label="${alt}" style="background:#fff;border-radius:12px;max-width:100%;height:auto">${inner}</svg>`;
  const ln = (x1, y1, x2, y2, c, w, d) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c || "#333"}" stroke-width="${w || 2}"${d ? ' stroke-dasharray="5 4"' : ""}/>`;
  const BLUE = "#2b7de9", PINK = "#e8368f", ORANGE = "#e08a00", GREEN = "#1aa36f", PURPLE = "#8a54e0", RED = "#d0453a";

  /* unit circle with key first-quadrant angles */
  const unitCircle = (() => {
    const cx = 200, cy = 170, R = 120; let g = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#333" stroke-width="2"/>` + ln(60, cy, 340, cy, "#555", 1.5) + ln(cx, 30, cx, 310, "#555", 1.5);
    const pts = [[0, "(1, 0)", "0"], [30, "(√3/2, 1/2)", "π/6"], [45, "(√2/2, √2/2)", "π/4"], [60, "(1/2, √3/2)", "π/3"], [90, "(0, 1)", "π/2"], [180, "(−1, 0)", "π"], [270, "(0, −1)", "3π/2"]];
    const cols = [BLUE, PINK, ORANGE, GREEN, PURPLE, BLUE, BLUE];
    pts.forEach(([d, lab, rad], i) => { const a = d * Math.PI / 180, x = cx + R * Math.cos(a), y = cy - R * Math.sin(a), c = cols[i];
      if (d > 0 && d < 90) g += ln(cx, cy, x, y, c, 1.5, 1);
      g += `<circle cx="${x}" cy="${y}" r="5" fill="${c}"/>`;
      const lx = cx + (R + 14) * Math.cos(a), ly = cy - (R + 14) * Math.sin(a);
      g += t(lx + (d === 0 ? 24 : d === 180 ? -24 : d === 90 || d === 270 ? 0 : 6), ly + (d === 270 ? 14 : d === 90 ? -4 : 4), lab, { fs: 11, b: 1, c, a: d > 0 && d < 90 ? "start" : "middle" });
      if (d > 0 && d < 90) g += t(cx + 46 * Math.cos(a) + 4, cy - 46 * Math.sin(a) + 4, rad, { fs: 10, c, a: "start" }); });
    g += t(150, 250, "QIII: tan +", { fs: 11, c: "#666" }) + t(255, 250, "QIV: cos +", { fs: 11, c: "#666" }) + t(140, 100, "QII: sin +", { fs: 11, c: "#666" }) + t(345, 40, "QI: all +", { fs: 11, c: "#666" });
    return svg(440, 340, g, "unit circle showing the first quadrant special angles and quadrant signs") + note("Each point is (cos θ, sin θ). Use the first-quadrant values and the quadrant signs (All Students Take Calculus) for every other angle.");
  })();

  /* Law of Sines / Cosines triangle */
  const tri = (() => {
    const A = [40, 200], B = [330, 200], C = [210, 40];
    let g = `<polygon points="${A} ${B} ${C}" fill="#2b7de914" stroke="#333" stroke-width="2.5"/>`;
    g += t(A[0] - 12, A[1] + 6, "A", { b: 1, fs: 15, c: BLUE }) + t(B[0] + 12, B[1] + 6, "B", { b: 1, fs: 15, c: PINK }) + t(C[0], C[1] - 10, "C", { b: 1, fs: 15, c: GREEN });
    g += t((B[0] + C[0]) / 2 + 16, (B[1] + C[1]) / 2, "a", { b: 1, fs: 15, c: BLUE }) + t((A[0] + C[0]) / 2 - 14, (A[1] + C[1]) / 2, "b", { b: 1, fs: 15, c: PINK }) + t((A[0] + B[0]) / 2, A[1] + 20, "c", { b: 1, fs: 15, c: GREEN });
    g += t(380, 60, "Know an angle + its opposite side?", { a: "start", b: 1 }) + t(380, 80, "→ Law of Sines: a/sin A = b/sin B", { a: "start" });
    g += t(380, 125, "SSS or SAS (no pair)?", { a: "start", b: 1 }) + t(380, 145, "→ Law of Cosines:", { a: "start" }) + t(380, 163, "c² = a² + b² − 2ab cos C", { a: "start" });
    return svg(620, 230, g, "triangle ABC with each side labeled across from its angle");
  })();

  /* polar point */
  const polar = G.graph({ x: [-5, 3], y: [-1, 5], step: 1, lines: [[0, 0, -2, 3.464, PINK]], pts: [[-2, 3.464, "(−2, 2√3)  =  (r = 4, θ = 120°)"]],
    shade: [(X, Y) => { let d = `M${X(0.8)} ${Y(0)}`; for (let i = 0; i <= 30; i++) { const a = i / 30 * 2 * Math.PI / 3; d += ` L${X(0.8 * Math.cos(a))} ${Y(0.8 * Math.sin(a))}`; } return `<path d="${d}" fill="none" stroke="${ORANGE}" stroke-width="2.5"/>` + t(X(0.6), Y(1.1), "θ = 120°", { a: "start", b: 1, fs: 11, c: ORANGE }) + t(X(-1.4), Y(1.5), "r = 4", { b: 1, fs: 11, c: PINK }); }], alt: "a point in quadrant two with its polar distance and angle" });

  /* conics */
  const conic = (() => {
    const g1 = G.graph({ w: 260, h: 240, x: [-7, 7], y: [-5, 5], step: 5, fns: [{ f: x => (Math.abs(x) <= 5 ? 3 * Math.sqrt(1 - x * x / 25) : NaN) }, { f: x => (Math.abs(x) <= 5 ? -3 * Math.sqrt(1 - x * x / 25) : NaN) }], pts: [[4, 0, "", PINK], [-4, 0, "", PINK], [5, 0, "", GREEN], [-5, 0, "", GREEN]], alt: "ellipse with foci and vertices" });
    const g2 = G.graph({ w: 260, h: 240, x: [-6, 6], y: [-7, 7], step: 5, fns: [{ f: x => 4 * Math.sqrt(1 + x * x / 9) }, { f: x => -4 * Math.sqrt(1 + x * x / 9) }], lines: [[-6, -8, 6, 8], [-6, 8, 6, -8]], pts: [[0, 4, "", GREEN], [0, -4, "", GREEN]], alt: "vertical hyperbola with asymptotes" });
    return `<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">${g1}${g2}</div>` + note("Left: ellipse x²/25 + y²/9 = 1 (vertices ±5, foci ±4). Right: hyperbola y²/16 − x²/9 = 1 with asymptotes y = ±(4/3)x.");
  })();

  /* identity cheat card */
  const idCard = `<table style="border-collapse:collapse;font-size:.92rem;max-width:560px">${[["Family", "Identities"], ["Pythagorean", "sin²x + cos²x = 1 · 1 + tan²x = sec²x · 1 + cot²x = csc²x"], ["Quotient / reciprocal", "tan x = sin x/cos x · csc x = 1/sin x · sec x = 1/cos x"], ["Even / odd", "cos(−x) = cos x · sin(−x) = −sin x"], ["Sum / difference", "sin(A ± B) = sin A cos B ± cos A sin B · cos(A ± B) = cos A cos B ∓ sin A sin B"], ["Double angle", "sin 2x = 2 sin x cos x · cos 2x = cos²x − sin²x = 1 − 2sin²x = 2cos²x − 1"]].map((r, i) => `<tr>${r.map(c => `<${i ? "td" : "th"} style="border:1px solid #ccc;padding:6px 8px;text-align:left;vertical-align:top;background:${i ? "#fff" : "#f3f3f6"};color:#222">${c}</${i ? "td" : "th"}>`).join("")}</tr>`).join("")}</table>`;

  /* sequences */
  const seq = G.graph({ x: [0, 8], y: [0, 20], step: 2, pts: [1, 2, 3, 4, 5, 6, 7].map(n => [n, 12 * Math.pow(1 / 3, n - 1) + 0, "", PINK]).concat([1, 2, 3, 4, 5, 6, 7].map(n => [n, 12 * 1.5 * (1 - Math.pow(1 / 3, n)), "", BLUE])), lines: [[0, 18, 8, 18, GREEN]],
    shade: [(X, Y) => t(X(7.8), Y(18) - 6, "sum → 18", { a: "end", b: 1, fs: 11, c: GREEN }) + t(X(1.3), Y(12) + 4, "terms 12, 4, 4/3…", { a: "start", fs: 11, b: 1, c: PINK }) + t(X(2.2), Y(16), "partial sums", { a: "start", fs: 11, b: 1, c: BLUE })], alt: "terms of a geometric sequence shrinking while partial sums approach 18" }) + note("Infinite geometric series 12 + 4 + 4/3 + …: the terms (pink) shrink toward 0, and the running totals (blue) level off at 12/(1 − 1/3) = 18.");

  const V = {
    PCV_TRANS: G.graph({ x: [-6, 4], y: [-4, 7], step: 2, fns: [{ f: x => x * x, c: "#999", label: "y = x²", lx: 2.4 }, { f: x => -2 * (x + 3) ** 2 + 5 }], pts: [[0, 0, "", "#999"], [-3, 5, "vertex (−3, 5)"]], alt: "parabola y = x squared and its transformation" }) + note("Blue: y = −2(x + 3)² + 5. Start at the parent (gray). Left 3, stretch by 2 and flip, then up 5."),
    PCV_POLY: G.graph({ x: [-3.5, 3], y: [-6, 8], step: 2, fns: [{ f: x => -((x - 1) ** 2) * (x + 2), label: "f(x) = −(x − 1)²(x + 2)", lx: 2.6 }], pts: [[-2, 0, "cross", PINK], [1, 0, "bounce", PINK], [0, -2, "(0, −2)"]], alt: "cubic crossing at x = −2 and bouncing at x = 1" }) + note("Odd degree with a negative leading coefficient: up on the left, down on the right."),
    PCV_RAT: G.graph({ x: [-6, 6], y: [-6, 6], step: 2, fns: [{ f: x => (Math.abs(x - 2) < 0.03 ? NaN : (x + 2) / (x + 1)) }], lines: [[-1, -6, -1, 6, ORANGE], [-6, 1, 6, 1, GREEN]],
      shade: [(X, Y) => `<circle cx="${X(2)}" cy="${Y(4 / 3)}" r="5.5" fill="#fff" stroke="${RED}" stroke-width="3"/>` + t(X(2) + 8, Y(4 / 3) - 10, "hole (2, 4/3)", { a: "start", b: 1, fs: 11, c: RED }) + t(X(-1) + 4, Y(5.4), "VA x = −1", { a: "start", b: 1, fs: 11, c: ORANGE }) + t(X(-5.8), Y(1) - 6, "HA y = 1", { a: "start", b: 1, fs: 11, c: GREEN })], alt: "rational function with a hole, vertical asymptote and horizontal asymptote" }) + note("f(x) = (x² − 4)/(x² − x − 2) simplifies to (x + 2)/(x + 1) with a hole at x = 2."),
    PCV_EXPLOG: G.graph({ x: [-4, 8], y: [-4, 8], step: 2, fns: [{ f: x => Math.pow(2, x), label: "y = 2ˣ", lx: 2.6 }, { f: x => (x > 0 ? Math.log2(x) : NaN), c: PINK, label: "y = log₂ x", lx: 7.6 }], lines: [[-4, -4, 8, 8, "#999"]], pts: [[0, 1, "(0, 1)"], [1, 0, "(1, 0)", PINK]], alt: "exponential and logarithm graphs reflected over y = x" }) + note("y = 2ˣ and y = log₂ x are inverses: reflections over the dashed line y = x."),
    PCV_UNIT: unitCircle,
    PCV_SIN: G.graph({ w: 380, x: [-0.5, 7.5], y: [-3, 5], step: 1, fns: [{ f: x => 3 * Math.sin(2 * x - Math.PI) + 1 }], lines: [[-0.5, 1, 7.5, 1, GREEN]], pts: [[Math.PI / 2, 1, "start π/2"], [Math.PI / 2 + Math.PI / 4, 4, "max 4", PINK], [Math.PI / 2 + 3 * Math.PI / 4, -2, "min −2", PINK]], alt: "sine wave with amplitude 3, period pi, shifted right pi over 2, midline 1" }) + note("y = 3 sin(2(x − π/2)) + 1. Midline y = 1 (green). One full cycle takes π, starting at x = π/2."),
    PCV_ID: idCard,
    PCV_TRI: tri,
    PCV_POLAR: polar + note("x = r cos θ, y = r sin θ. Always sketch the point to check the quadrant of θ."),
    PCV_CONIC: conic,
    PCV_SEQ: seq
  };
  (window.TUTOR_UNITS || []).forEach(u => { if (u.course === "Precalculus" && V[u.visual]) u.visual = V[u.visual]; });
})();
