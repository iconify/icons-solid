import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/izbp5ibgn.css';
import '../../css/w/wnfhb_byq.css';
import '../../css/y/y0oosqbxx.css';
import '../../css/x/xmspouphj.css';
import '../../css/f/f4j131lut.css';
import '../../css/e/enfzrlk_r.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="izbp5ibgn"/><path class="wnfhb_byq"/><path class="y0oosqbxx"/><path class="xmspouphj"/><path class="f4j131lut"/><path class="enfzrlk_r"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:microsoftentraid"} {...others} />);
}

export default Component;
