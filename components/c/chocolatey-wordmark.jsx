import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fovqo_b6k.css';
import '../../css/t/thi2bkbcr.css';
import '../../css/x/xi8ly3b7j.css';
import '../../css/m/m3zdz66uv.css';
import '../../css/k/k5_ee_z1q.css';
import '../../css/p/pjjnjabgz.css';
import '../../css/u/umgo43mrb.css';
import '../../css/w/wxjuxacbd.css';
import '../../css/x/xxm7l9_kb.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="fovqo_b6k"/><path class="thi2bkbcr"/><path class="xi8ly3b7j"/><path class="m3zdz66uv"/><path class="k5_ee_z1q"/><path class="pjjnjabgz"/><path class="umgo43mrb"/><path class="wxjuxacbd"/><path class="xxm7l9_kb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:chocolatey-wordmark"} {...others} />);
}

export default Component;
