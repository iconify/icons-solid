import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yirxaabex.css';
import '../../css/n/ne_pf3gqe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yirxaabex"/><path class="ne_pf3gqe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:separator-horizontal"} {...others} />);
}

export default Component;
