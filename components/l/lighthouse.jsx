import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rfrj91tvg.css';
import '../../css/a/a72-vcbbk.css';
import '../../css/u/uy9x_eb7x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="rfrj91tvg"/><path class="a72-vcbbk wm-a"/><path class="uy9x_eb7x wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:lighthouse"} {...others} />);
}

export default Component;
