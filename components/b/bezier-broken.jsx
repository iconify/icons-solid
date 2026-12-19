import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/c/cmph_4r1w.css';
import '../../css/j/jv-bylbok.css';
import '../../css/t/tq4dpccdc.css';
import '../../css/s/sud_qacag.css';
import '../../css/w/wpm2y0b2o.css';
import '../../css/q/q7yg16bgn.css';
import '../../css/v/vh65f6r3j.css';
import '../../css/c/c5da7xb5i.css';
import '../../css/h/hxew-9iww.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="cmph_4r1w"/><path class="jv-bylbok"/><path class="tq4dpccdc"/><path class="sud_qacag"/><path class="wpm2y0b2o"/><path class="q7yg16bgn"/><path class="vh65f6r3j"/><path class="c5da7xb5i"/><path class="hxew-9iww"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bezier-broken"} {...others} />);
}

export default Component;
