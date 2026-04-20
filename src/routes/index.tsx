import { usePostHog } from "@posthog/react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Terminal } from "lucide-react";
import SkillCard from "@/components/SkiilCard";
import { dummySkills } from "@/lib/dummy-skills";

export const Route = createFileRoute("/")({ component: App });

function App() {
	const posthog = usePostHog();

	const handleBrowseRegistry = () => {
		posthog.capture("browse_registry_clicked");
	};

	const handlePublishSkill = () => {
		posthog.capture("publish_skill_clicked");
	};

	return (
		<main id="home">
			<section className="hero">
				<div className="copy">
					<h1>
						The Registry for <br />
						<span className="text-gradient"> Agentic Integlligence</span>
					</h1>
					<p>
						A hight-performance registry for procedural agent skills. Discover,
						publish and operate reusable agent capabilities from a route-driven
						workspace.
					</p>
				</div>
				<div className="actions">
					<Link
						to="/skills"
						className="btn-primary"
						onClick={handleBrowseRegistry}
					>
						<Terminal size={18} />
						<span>Browse Registry</span>
					</Link>
					<Link
						to="/skills/new"
						className="btn-secondary"
						onClick={handlePublishSkill}
					>
						<span>Publish skill</span>
					</Link>
				</div>
			</section>
			<section className="latest">
				<div className="space-y-2">
					<h2>
						Recently Created <span className="text-gradient">Skills</span>
					</h2>
					<p>
						Latest skills loader from database in descending creation order.
					</p>
				</div>
				<div>
					{dummySkills.length > 0 ? (
						<div className="skills-grid">
							{dummySkills.map((skill) => (
								<SkillCard key={skill.id} skill={skill} />
							))}
						</div>
					) : (
						<p>No skills have been created yet.</p>
					)}
				</div>
			</section>
		</main>
	);
}
