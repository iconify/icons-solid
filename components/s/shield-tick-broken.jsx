import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mgkf4o9ra.css';
import '../../css/p/po7410n6h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mgkf4o9ra"/><path class="po7410n6h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shield-tick-broken"} {...others} />);
}

export default Component;
