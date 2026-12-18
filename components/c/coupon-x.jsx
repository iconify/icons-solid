import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mq9b12ypb.css';
import '../../css/b/bqx8eybot.css';
import '../../css/r/rzpg6dbgo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mq9b12ypb"/><line x1="14.5" x2="9.5" y1="8" y2="16"/><circle class="bqx8eybot"/><path class="rzpg6dbgo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:coupon-x"} {...others} />);
}

export default Component;
