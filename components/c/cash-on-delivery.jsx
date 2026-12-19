import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/szzn4dbpr.css';
import '../../css/j/j5tk6acic.css';
import '../../css/l/lh-6o-bzq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="szzn4dbpr"/><circle class="j5tk6acic"/><path class="lh-6o-bzq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:cash-on-delivery"} {...others} />);
}

export default Component;
