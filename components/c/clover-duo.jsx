import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/i-slfbbbd.css';
import '../../css/j/jz53q1bjw.css';
import '../../css/l/ldu9_mtko.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="i-slfbbbd"/><path class="jz53q1bjw wm-a"/><path class="ldu9_mtko"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:clover-duo"} {...others} />);
}

export default Component;
