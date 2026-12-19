import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s9z-8wbqj.css';
import '../../css/e/e3oreloov.css';
import '../../css/e/evt_g4bsk.css';
import '../../css/o/oc3-51bay.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="s9z-8wbqj"/><path class="e3oreloov"/><path class="evt_g4bsk"/><path class="oc3-51bay"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ticket-star-broken"} {...others} />);
}

export default Component;
