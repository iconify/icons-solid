import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qkyfnnbsc.css';
import '../../css/c/cjm1etbdq.css';
import '../../css/q/q_etlubrm.css';
import '../../css/d/d3mqqbc3n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qkyfnnbsc"/><path class="cjm1etbdq"/><path class="q_etlubrm"/><path class="d3mqqbc3n"/><path class="qkyfnnbsc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:turntable-duotone"} {...others} />);
}

export default Component;
