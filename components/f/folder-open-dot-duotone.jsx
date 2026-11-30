import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rssz2qbpu.css';
import '../../css/b/bozcviofp.css';
import '../../css/u/u2ohqhuni.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="rssz2qbpu"/><path class="bozcviofp"/><path class="u2ohqhuni"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:folder-open-dot-duotone"} {...others} />);
}

export default Component;
