import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tfrsz09wg.css';
import '../../css/q/qwbok3bgl.css';
import '../../css/h/hd36e52nh.css';
import '../../css/a/a14rjhbhb.css';
import '../../css/p/pa_4e3bgz.css';
import '../../css/m/mcy1d9ynx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="tfrsz09wg"/><path class="qwbok3bgl"/><path class="hd36e52nh"/><path class="a14rjhbhb"/><path class="pa_4e3bgz"/><path class="mcy1d9ynx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:square-dashed-bottom-duotone"} {...others} />);
}

export default Component;
