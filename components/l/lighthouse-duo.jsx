import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/va2715_gk.css';
import '../../css/d/d03s91b5f.css';
import '../../css/u/uy9x_eb7x.css';
import '../../css/r/rfrj91tvg.css';
import '../../css/a/a72-vcbbk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="va2715_gk"/><path class="d03s91b5f wm-a"/><path class="uy9x_eb7x wm-s"/><path class="rfrj91tvg"/><path class="a72-vcbbk wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:lighthouse-duo"} {...others} />);
}

export default Component;
