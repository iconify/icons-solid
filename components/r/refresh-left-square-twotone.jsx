import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/a/ajj3zzbjm.css';
import '../../css/w/wv_-5yb_q.css';
import '../../css/r/r_gj3s_0b.css';
import '../../css/q/qkllh3m2d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><g class="n52mgrb1s"><path class="ajj3zzbjm"/><path class="wv_-5yb_q"/><path class="r_gj3s_0b"/></g><path class="qkllh3m2d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:refresh-left-square-twotone"} {...others} />);
}

export default Component;
