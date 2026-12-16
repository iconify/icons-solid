import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/m/mnwd-aboc.css';
import '../../css/a/ab8p1kbwf.css';
import '../../css/v/vo9yz4blb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="mnwd-aboc wm-k"/><path class="ab8p1kbwf wm-k"/><path class="vo9yz4blb wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:bluetooth-connected-sketch"} {...others} />);
}

export default Component;
