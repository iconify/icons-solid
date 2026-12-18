import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dpvb92b8b.css';
import '../../css/q/qi_kosbhm.css';
import '../../css/i/ikfwtxb1w.css';
import '../../css/h/h5fs9hw_k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dpvb92b8b"/><path class="qi_kosbhm"/><path class="ikfwtxb1w"/><path class="h5fs9hw_k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:thermometer"} {...others} />);
}

export default Component;
