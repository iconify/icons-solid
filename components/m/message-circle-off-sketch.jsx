import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/g/g20j45jjf.css';
import '../../css/x/x9qk4ktsh.css';
import '../../css/l/lgp8s9dkl.css';
import '../../css/w/w8x496czd.css';
import '../../css/t/tz23zyk4w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="g20j45jjf"/><path class="wm-k x9qk4ktsh"/><path class="lgp8s9dkl wm-s"/><path class="w8x496czd wm-k"/><path class="tz23zyk4w wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:message-circle-off-sketch"} {...others} />);
}

export default Component;
