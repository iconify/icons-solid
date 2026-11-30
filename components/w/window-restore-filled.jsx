import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/i_b2_-g_p.css';
import '../../css/h/hui0r2bwm.css';
import '../../css/p/py87emqqr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="i_b2_-g_p"/><path class="hui0r2bwm"/><path class="py87emqqr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:window-restore-filled"} {...others} />);
}

export default Component;
