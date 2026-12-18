import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bl36skb4o.css';
import '../../css/m/moq-b_bnr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bl36skb4o"/><path class="moq-b_bnr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:trend-down"} {...others} />);
}

export default Component;
