import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dl0mjjbin.css';
import '../../css/f/f5msreduh.css';
import '../../css/p/pv1nmcbjl.css';
import '../../css/h/hjlij2o5s.css';
import '../../css/i/ic5niwbad.css';
import '../../css/j/jl6z83j5x.css';
import '../../css/f/fxwrtzuep.css';
import '../../css/h/hq66rvvmt.css';
import '../../css/m/m3koyfgfl.css';
import '../../css/g/g9c4ykb9u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="dl0mjjbin"/><path class="f5msreduh"/><path class="pv1nmcbjl"/><path class="hjlij2o5s"/><path class="ic5niwbad"/><path class="jl6z83j5x"/><path class="fxwrtzuep"/><path class="hq66rvvmt"/><path class="m3koyfgfl"/><path class="g9c4ykb9u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:arrow-down-narrow-wide-duotone"} {...others} />);
}

export default Component;
