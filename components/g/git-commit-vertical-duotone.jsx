import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/f/fnf6pdbdu.css';
import '../../css/l/l7tz4wtzp.css';
import '../../css/e/e2nq-yvbg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="fnf6pdbdu"/><path class="l7tz4wtzp"/><path class="e2nq-yvbg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:git-commit-vertical-duotone"} {...others} />);
}

export default Component;
