import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/czvnkhjpg.css';
import '../../css/e/ep57owtiq.css';
import '../../css/d/dg2gcmbun.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="czvnkhjpg wm-k"/><path class="ep57owtiq wm-k"/><path class="dg2gcmbun wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:plumbob-duo"} {...others} />);
}

export default Component;
