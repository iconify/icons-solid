import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/g0s2jnbns.css';
import '../../css/j/jvsut_9qk.css';
import '../../css/g/glzccab7x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="16.25" x2="10.5" y1="3" y2="16.5"/><path class="g0s2jnbns"/><circle class="jvsut_9qk"/><path class="glzccab7x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:golf-club"} {...others} />);
}

export default Component;
