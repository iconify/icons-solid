import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dc8cocc-b.css';
import '../../css/y/yqghi_b_r.css';
import '../../css/p/pe_x5gbal.css';
import '../../css/d/dqsxt3vul.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dc8cocc-b"/><path class="yqghi_b_r"/><path class="pe_x5gbal"/><path class="dqsxt3vul"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:widget"} {...others} />);
}

export default Component;
