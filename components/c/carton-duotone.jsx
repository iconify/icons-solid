import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ug6l5hbun.css';
import '../../css/h/hfe-57rvs.css';
import '../../css/r/riix_db4t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ug6l5hbun"/><path class="hfe-57rvs"/><path class="riix_db4t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:carton-duotone"} {...others} />);
}

export default Component;
