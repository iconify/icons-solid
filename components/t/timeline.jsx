import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xa3occbdc.css';
import '../../css/u/ua58tw-lr.css';
import '../../css/e/e_m0ivb6x.css';
import '../../css/y/yb7y-4bqn.css';
import '../../css/s/sr0apmizl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="xa3occbdc"/><path class="ua58tw-lr"/><path class="e_m0ivb6x"/><path class="yb7y-4bqn"/><path class="sr0apmizl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:timeline"} {...others} />);
}

export default Component;
