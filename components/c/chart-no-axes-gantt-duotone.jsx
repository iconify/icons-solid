import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j52gzibre.css';
import '../../css/g/gw3c8-qze.css';
import '../../css/f/f2gmbjo6e.css';
import '../../css/s/s994z3b0d.css';
import '../../css/y/yw-dgs_nk.css';
import '../../css/v/vk8fbtbvl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="j52gzibre"/><path class="gw3c8-qze"/><path class="f2gmbjo6e"/><path class="s994z3b0d"/><path class="yw-dgs_nk"/><path class="vk8fbtbvl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:chart-no-axes-gantt-duotone"} {...others} />);
}

export default Component;
