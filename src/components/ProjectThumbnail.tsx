import type { ProjectItem } from "@/types/portfolio";

export function ProjectThumbnail({ project }: { project: ProjectItem }) {
  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-[#E6E5DF] bg-[#EFEEE9]">
      <svg
        viewBox="0 0 640 360"
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        role="img"
        aria-label={`${project.title} structural diagram`}
      >
        <rect width="640" height="360" fill="#EFEEE9" />

        {/* Editorial frame */}
        <rect
          x="32"
          y="28"
          width="576"
          height="304"
          rx="12"
          fill="#FFFFFF"
          stroke="#E6E5DF"
          strokeWidth="1.5"
        />
        <line
          x1="32"
          y1="66"
          x2="608"
          y2="66"
          stroke="#E6E5DF"
          strokeWidth="1"
        />
        <circle cx="56" cy="47" r="4" fill="#DCE7E1" />
        <circle cx="72" cy="47" r="4" fill="#DCE7E1" />
        <circle cx="88" cy="47" r="4" fill="#527C70" />
        <text
          x="112"
          y="51"
          fill="#738091"
          fontSize="11"
          fontFamily="sans-serif"
          fontWeight="600"
        >
          {project.category.toUpperCase()} • {project.year}
        </text>

        {project.id === "resume-screening-ai" && (
          <g>
            <rect
              x="56"
              y="90"
              width="250"
              height="216"
              rx="8"
              fill="#F7F6F2"
              stroke="#E6E5DF"
            />
            <text
              x="76"
              y="118"
              fill="#527C70"
              fontSize="11"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              SUPERVISED CLASSIFIERS
            </text>
            <text x="76" y="148" fill="#252B32" fontSize="11" fontFamily="sans-serif">
              XGBoost
            </text>
            <rect x="76" y="156" width="190" height="12" rx="4" fill="#527C70" />

            <text x="76" y="188" fill="#252B32" fontSize="11" fontFamily="sans-serif">
              Random Forest
            </text>
            <rect x="76" y="196" width="168" height="12" rx="4" fill="#738091" />

            <text x="76" y="228" fill="#252B32" fontSize="11" fontFamily="sans-serif">
              Support Vector Machine
            </text>
            <rect x="76" y="236" width="154" height="12" rx="4" fill="#A5B4AC" />

            <text x="76" y="268" fill="#252B32" fontSize="11" fontFamily="sans-serif">
              Naive Bayes
            </text>
            <rect x="76" y="276" width="132" height="12" rx="4" fill="#DCE7E1" />

            <rect
              x="326"
              y="90"
              width="258"
              height="98"
              rx="8"
              fill="#F7F6F2"
              stroke="#E6E5DF"
            />
            <text
              x="346"
              y="120"
              fill="#252B32"
              fontSize="13"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              Text Preprocessing &amp; Features
            </text>
            <text x="346" y="144" fill="#738091" fontSize="11" fontFamily="sans-serif">
              Tokenization • Normalization • Vectorization
            </text>
            <rect x="346" y="158" width="94" height="16" rx="4" fill="#DCE7E1" />
            <rect x="448" y="158" width="94" height="16" rx="4" fill="#EFEEE9" />

            <rect
              x="326"
              y="206"
              width="258"
              height="100"
              rx="8"
              fill="#F7F6F2"
              stroke="#E6E5DF"
            />
            <text
              x="346"
              y="236"
              fill="#252B32"
              fontSize="13"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              Structured Candidate Ranking
            </text>
            <rect x="346" y="254" width="214" height="8" rx="4" fill="#DCE7E1" />
            <rect x="346" y="254" width="166" height="8" rx="4" fill="#527C70" />
            <rect x="346" y="272" width="214" height="8" rx="4" fill="#DCE7E1" />
            <rect x="346" y="272" width="132" height="8" rx="4" fill="#738091" />
          </g>
        )}

        {project.id === "accident-prevention-cv" && (
          <g>
            <rect
              x="56"
              y="90"
              width="320"
              height="216"
              rx="8"
              fill="#F7F6F2"
              stroke="#E6E5DF"
            />
            <path d="M148 306 L198 138 L234 138 L284 306 Z" fill="#EFEEE9" />
            <line
              x1="216"
              y1="146"
              x2="216"
              y2="298"
              stroke="#738091"
              strokeDasharray="8 6"
              strokeWidth="2"
            />
            <rect
              x="164"
              y="174"
              width="104"
              height="68"
              rx="6"
              fill="#DCE7E1"
              fillOpacity="0.45"
              stroke="#527C70"
              strokeWidth="2"
            />
            <rect x="164" y="154" width="104" height="20" rx="4" fill="#527C70" />
            <text
              x="173"
              y="168"
              fill="#FFFFFF"
              fontSize="10"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              YOLO / FAST R-CNN
            </text>

            <rect
              x="394"
              y="90"
              width="190"
              height="216"
              rx="8"
              fill="#F7F6F2"
              stroke="#E6E5DF"
            />
            <text
              x="412"
              y="118"
              fill="#527C70"
              fontSize="11"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              RISK SIGNALS
            </text>
            <rect x="412" y="134" width="154" height="38" rx="6" fill="#FFFFFF" stroke="#E6E5DF" />
            <text x="424" y="157" fill="#252B32" fontSize="11" fontFamily="sans-serif">
              Visibility Conditions
            </text>
            <rect x="412" y="184" width="154" height="38" rx="6" fill="#FFFFFF" stroke="#E6E5DF" />
            <text x="424" y="207" fill="#252B32" fontSize="11" fontFamily="sans-serif">
              Incident Patterns
            </text>
            <rect x="412" y="234" width="154" height="46" rx="6" fill="#DCE7E1" />
            <text
              x="424"
              y="262"
              fill="#527C70"
              fontSize="11"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              Best Poster Award 2024
            </text>
          </g>
        )}

        {project.id === "conzura-sign-management" && (
          <g>
            <rect
              x="56"
              y="96"
              width="156"
              height="92"
              rx="8"
              fill="#F7F6F2"
              stroke="#527C70"
              strokeWidth="1.5"
            />
            <text x="72" y="122" fill="#527C70" fontSize="11" fontWeight="700" fontFamily="monospace">
              users_rbac
            </text>
            <line x1="68" y1="132" x2="200" y2="132" stroke="#E6E5DF" />
            <text x="72" y="150" fill="#252B32" fontSize="10" fontFamily="monospace">
              PK user_id
            </text>
            <text x="72" y="168" fill="#738091" fontSize="10" fontFamily="monospace">
              FK role_id
            </text>

            <rect
              x="242"
              y="96"
              width="156"
              height="92"
              rx="8"
              fill="#F7F6F2"
              stroke="#E6E5DF"
              strokeWidth="1.5"
            />
            <text x="258" y="122" fill="#252B32" fontSize="11" fontWeight="700" fontFamily="monospace">
              sign_workflows
            </text>
            <line x1="254" y1="132" x2="386" y2="132" stroke="#E6E5DF" />
            <text x="258" y="150" fill="#252B32" fontSize="10" fontFamily="monospace">
              PK workflow_id
            </text>
            <text x="258" y="168" fill="#738091" fontSize="10" fontFamily="monospace">
              FK owner_id
            </text>

            <rect
              x="428"
              y="96"
              width="156"
              height="92"
              rx="8"
              fill="#F7F6F2"
              stroke="#E6E5DF"
              strokeWidth="1.5"
            />
            <text x="444" y="122" fill="#252B32" fontSize="11" fontWeight="700" fontFamily="monospace">
              audit_logs
            </text>
            <line x1="440" y1="132" x2="572" y2="132" stroke="#E6E5DF" />
            <text x="444" y="150" fill="#252B32" fontSize="10" fontFamily="monospace">
              PK audit_id
            </text>
            <text x="444" y="168" fill="#738091" fontSize="10" fontFamily="monospace">
              FK entity_ref
            </text>

            <line x1="212" y1="142" x2="242" y2="142" stroke="#527C70" strokeWidth="1.5" />
            <line x1="398" y1="142" x2="428" y2="142" stroke="#527C70" strokeWidth="1.5" />

            <rect
              x="56"
              y="212"
              width="528"
              height="92"
              rx="8"
              fill="#DCE7E1"
              fillOpacity="0.45"
              stroke="#DCE7E1"
            />
            <text x="76" y="244" fill="#252B32" fontSize="13" fontWeight="700" fontFamily="sans-serif">
              15-Table Normalized MySQL Schema + React/Vite Workflows
            </text>
            <text x="76" y="270" fill="#527C70" fontSize="11" fontWeight="600" fontFamily="sans-serif">
              DDL Constraints • Datasource Auditing • End-to-End Integrity
            </text>
          </g>
        )}

        {project.id === "hotel-management-system" && (
          <g>
            <rect
              x="56"
              y="92"
              width="172"
              height="214"
              rx="8"
              fill="#F7F6F2"
              stroke="#E6E5DF"
            />
            <text
              x="74"
              y="120"
              fill="#527C70"
              fontSize="11"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              MODULES
            </text>
            <rect x="74" y="138" width="136" height="34" rx="6" fill="#DCE7E1" />
            <text x="86" y="159" fill="#252B32" fontSize="11" fontWeight="600" fontFamily="sans-serif">
              Room Reservations
            </text>
            <rect x="74" y="184" width="136" height="34" rx="6" fill="#FFFFFF" stroke="#E6E5DF" />
            <text x="86" y="205" fill="#252B32" fontSize="11" fontFamily="sans-serif">
              Customer Records
            </text>
            <rect x="74" y="230" width="136" height="34" rx="6" fill="#FFFFFF" stroke="#E6E5DF" />
            <text x="86" y="251" fill="#252B32" fontSize="11" fontFamily="sans-serif">
              Structured Reports
            </text>

            <rect
              x="246"
              y="92"
              width="338"
              height="98"
              rx="8"
              fill="#F7F6F2"
              stroke="#E6E5DF"
            />
            <text x="266" y="122" fill="#252B32" fontSize="13" fontWeight="700" fontFamily="sans-serif">
              Room Availability &amp; Booking Flow
            </text>
            <rect x="266" y="140" width="66" height="28" rx="6" fill="#DCE7E1" />
            <rect x="342" y="140" width="66" height="28" rx="6" fill="#527C70" />
            <rect x="418" y="140" width="66" height="28" rx="6" fill="#DCE7E1" />
            <rect x="494" y="140" width="66" height="28" rx="6" fill="#FFFFFF" stroke="#E6E5DF" />

            <rect
              x="246"
              y="206"
              width="338"
              height="100"
              rx="8"
              fill="#F7F6F2"
              stroke="#E6E5DF"
            />
            <text x="266" y="236" fill="#252B32" fontSize="13" fontWeight="700" fontFamily="sans-serif">
              Guest Records &amp; Daily Reporting
            </text>
            <rect x="266" y="254" width="290" height="8" rx="4" fill="#DCE7E1" />
            <rect x="266" y="254" width="218" height="8" rx="4" fill="#527C70" />
            <rect x="266" y="272" width="290" height="8" rx="4" fill="#DCE7E1" />
            <rect x="266" y="272" width="164" height="8" rx="4" fill="#738091" />
          </g>
        )}
      </svg>
    </div>
  );
}
