import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rsajvmota.css';
import '../../css/i/iniiiubac.css';
import '../../css/o/o15soigdc.css';
import '../../css/m/mh1vkfbzs.css';
import '../../css/d/dv6tzcboj.css';
import '../../css/a/aup5ofb6s.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="rsajvmota"/><path class="iniiiubac"/><path class="o15soigdc"/><path class="mh1vkfbzs"/><path class="dv6tzcboj"/><path class="aup5ofb6s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:kyverno-wordmark"} {...others} />);
}

export default Component;
