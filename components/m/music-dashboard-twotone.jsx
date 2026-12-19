import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v2cmpqgbf.css';
import '../../css/y/yljljac1y.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/q/q5l2owo1q.css';
import '../../css/j/jf54_7ghb.css';
import '../../css/b/btsd18b5v.css';
import '../../css/t/ttgjdsiqw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="v2cmpqgbf"/><path class="yljljac1y"/><g class="n52mgrb1s"><path class="q5l2owo1q"/><path class="jf54_7ghb"/><path class="btsd18b5v"/><path class="ttgjdsiqw"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-dashboard-twotone"} {...others} />);
}

export default Component;
