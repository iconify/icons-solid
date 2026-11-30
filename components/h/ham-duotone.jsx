import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s8p81xbyd.css';
import '../../css/d/dhy5bs5ug.css';
import '../../css/p/pt3-op2zr.css';
import '../../css/k/ko5hodt_t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="s8p81xbyd"/><path class="dhy5bs5ug"/><path class="s8p81xbyd"/><path class="pt3-op2zr"/><path class="ko5hodt_t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:ham-duotone"} {...others} />);
}

export default Component;
