import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qs82tr2ed.css';
import '../../css/j/jha843-2i.css';
import '../../css/p/pc60mpb-p.css';
import '../../css/t/tykkv-b7v.css';
import '../../css/f/fnrq_xo_k.css';
import '../../css/w/wx07gjntp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qs82tr2ed"/><path class="jha843-2i"/><path class="pc60mpb-p"/><path class="tykkv-b7v"/><path class="fnrq_xo_k"/><path class="wx07gjntp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:smart-home-broken"} {...others} />);
}

export default Component;
