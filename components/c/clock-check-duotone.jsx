import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dcv0llb9o.css';
import '../../css/h/hwcs2oboj.css';
import '../../css/i/iddrhtujz.css';
import '../../css/q/ql9w4rbqj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="dcv0llb9o"/><path class="hwcs2oboj"/><path class="iddrhtujz"/><path class="ql9w4rbqj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:clock-check-duotone"} {...others} />);
}

export default Component;
