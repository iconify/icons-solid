import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/y/y9-ybhbss.css';
import '../../css/e/ebn_9qndr.css';
import '../../css/i/iyh5b9b-w.css';
import '../../css/n/njcyeeb2x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="wm-k y9-ybhbss"/><path class="ebn_9qndr wm-a"/><path class="iyh5b9b-w wm-k"/><path class="njcyeeb2x wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:fishing-rod-sketch"} {...others} />);
}

export default Component;
