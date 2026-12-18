import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s0vqx42-d.css';
import '../../css/x/xsnatlqjw.css';
import '../../css/n/ned8h8b_q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="s0vqx42-d"/><path class="xsnatlqjw"/><path class="ned8h8b_q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:arrow-bar-down"} {...others} />);
}

export default Component;
