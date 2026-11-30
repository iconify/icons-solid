import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cmb7dmbhv.css';
import '../../css/l/lzwfq14fm.css';
import '../../css/o/olqp5-9mh.css';
import '../../css/y/yu4xm_znn.css';
import '../../css/q/q7afd3b7j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="cmb7dmbhv"/><path class="lzwfq14fm"/><path class="olqp5-9mh"/><path class="yu4xm_znn"/><path class="q7afd3b7j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:pilcrow-right"} {...others} />);
}

export default Component;
