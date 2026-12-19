import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lbwn68bil.css';
import '../../css/w/w002iybxv.css';
import '../../css/c/cl_p_cb4k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lbwn68bil"/><path class="w002iybxv"/><path class="cl_p_cb4k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bookmark-broken"} {...others} />);
}

export default Component;
