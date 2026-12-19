import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rm-aplbwq.css';
import '../../css/w/w4c_oib4u.css';
import '../../css/o/ouu8mcc3g.css';
import '../../css/m/m3wlm7b-i.css';
import '../../css/k/kwmzg1bsq.css';
import '../../css/y/y6rijx18f.css';
import '../../css/e/edzd0nq7a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rm-aplbwq"/><path class="w4c_oib4u"/><path class="ouu8mcc3g"/><path class="m3wlm7b-i"/><path class="kwmzg1bsq"/><path class="y6rijx18f"/><path class="edzd0nq7a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hashtag-down"} {...others} />);
}

export default Component;
