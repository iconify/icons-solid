import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gvq8s0rov.css';
import '../../css/e/e-snfmbth.css';
import '../../css/i/id87399vc.css';
import '../../css/e/eq-adsbtt.css';
import '../../css/w/wqnwdsbla.css';
import '../../css/b/bjg5x60ac.css';
import '../../css/u/uojewjbfr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gvq8s0rov"/><path class="e-snfmbth"/><path class="id87399vc"/><path class="eq-adsbtt"/><path class="wqnwdsbla"/><path class="bjg5x60ac"/><path class="uojewjbfr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:truck-tick"} {...others} />);
}

export default Component;
