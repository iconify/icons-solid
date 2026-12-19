import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wfpzo2blb.css';
import '../../css/f/frp4p72zx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wfpzo2blb"/><path class="frp4p72zx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:volume-low-2-broken"} {...others} />);
}

export default Component;
