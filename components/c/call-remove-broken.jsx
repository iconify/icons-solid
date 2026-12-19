import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kf71h0byp.css';
import '../../css/v/vwvlrmb8k.css';
import '../../css/a/aao9s1bvw.css';
import '../../css/z/zel-v1vxz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kf71h0byp"/><path class="vwvlrmb8k"/><path class="aao9s1bvw"/><path class="zel-v1vxz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:call-remove-broken"} {...others} />);
}

export default Component;
