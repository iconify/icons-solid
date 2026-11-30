import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x8xyidb1n.css';
import '../../css/c/cjek1ib-r.css';
import '../../css/v/vrecxx6kh.css';
import '../../css/j/jtt8g10_o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="x8xyidb1n"/><path class="x8xyidb1n"/><path class="cjek1ib-r"/><path class="vrecxx6kh"/><path class="jtt8g10_o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:pc-case-duotone"} {...others} />);
}

export default Component;
