import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/u/um10p8-7j.css';
import '../../css/c/ckzox_oee.css';
import '../../css/w/whqdyd13w.css';
import '../../css/a/aezxtwb1c.css';
import '../../css/g/glc50fhbc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="um10p8-7j wm-k"/><path class="ckzox_oee wm-a"/><path class="whqdyd13w wm-k"/><path class="aezxtwb1c wm-a"/><path class="glc50fhbc wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:watermelon-sketch"} {...others} />);
}

export default Component;
