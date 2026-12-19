import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/d/dffo7cczk.css';
import '../../css/m/m0so-_bqx.css';
import '../../css/q/qy3tcvltl.css';
import '../../css/c/cuppt4bmo.css';
import '../../css/o/ojur59wzu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="dffo7cczk"/><path class="m0so-_bqx"/><path class="qy3tcvltl"/><path class="cuppt4bmo"/><path class="ojur59wzu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:import-broken"} {...others} />);
}

export default Component;
