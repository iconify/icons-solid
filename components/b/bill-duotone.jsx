import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/vf6begccg.css';
import '../../css/v/v3rbmqb6i.css';
import '../../css/o/onbg27h9p.css';
import '../../css/d/doqmoib-i.css';
import '../../css/r/rlds9lb5p.css';
import '../../css/q/q285mkt4o.css';
import '../../css/r/rmhlh_w8w.css';
import '../../css/j/jjm5nrwrj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="vf6begccg"/><path class="v3rbmqb6i"/><path class="onbg27h9p"/><path class="doqmoib-i"/></g><path class="rlds9lb5p"/><path class="q285mkt4o"/><path class="rmhlh_w8w"/><path class="jjm5nrwrj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bill-duotone"} {...others} />);
}

export default Component;
