import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/ajj3zzbjm.css';
import '../../css/w/wv_-5yb_q.css';
import '../../css/r/r_gj3s_0b.css';
import '../../css/i/imb1_vbcb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ajj3zzbjm"/><path class="wv_-5yb_q"/><path class="r_gj3s_0b"/><path class="imb1_vbcb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:refresh-left-square-broken"} {...others} />);
}

export default Component;
