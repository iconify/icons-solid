import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jzf381bfh.css';
import '../../css/v/vdpafkbcn.css';
import '../../css/o/o1utccbnh.css';
import '../../css/r/r7xk8o29f.css';
import '../../css/v/ve539obsq.css';
import '../../css/m/m91it7bsg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="jzf381bfh"/><path class="vdpafkbcn"/><path class="o1utccbnh"/><path class="r7xk8o29f"/><path class="ve539obsq"/><path class="m91it7bsg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:type-duotone"} {...others} />);
}

export default Component;
