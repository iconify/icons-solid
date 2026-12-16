import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/e/e702lpvjq.css';
import '../../css/x/x01co2bth.css';
import '../../css/h/h7v02sbnl.css';
import '../../css/d/d8gnd_bzm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="e702lpvjq"/><path class="wm-a x01co2bth"/><path class="h7v02sbnl wm-k"/><path class="d8gnd_bzm wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:lungs-sketch"} {...others} />);
}

export default Component;
