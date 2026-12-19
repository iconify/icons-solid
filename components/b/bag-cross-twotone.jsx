import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/g/gklhx3bqs.css';
import '../../css/e/eg23tu91o.css';
import '../../css/q/q8t_5ccve.css';
import '../../css/k/kat5inbgk.css';
import '../../css/s/snhbcpbku.css';
import '../../css/g/g6vr5tzqg.css';
import '../../css/d/dk7ma5pkz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><g class="gklhx3bqs"><path class="eg23tu91o"/><path class="q8t_5ccve"/></g><path class="kat5inbgk"/><path class="snhbcpbku"/><path class="g6vr5tzqg"/><path class="dk7ma5pkz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bag-cross-twotone"} {...others} />);
}

export default Component;
