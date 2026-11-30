import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w7ev3oimy.css';
import '../../css/f/f8n7w7psj.css';
import '../../css/v/vajax-0mf.css';
import '../../css/v/vplt43bvv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="w7ev3oimy"/><path class="f8n7w7psj"/><path class="vajax-0mf"/><path class="vplt43bvv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:chart-spline-duotone"} {...others} />);
}

export default Component;
