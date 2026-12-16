import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/y/y1m-4jb1g.css';
import '../../css/j/j1ljob4as.css';
import '../../css/p/p-vfdnbwn.css';
import '../../css/u/uuecqeb2l.css';
import '../../css/b/b4rbrybwm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="y1m-4jb1g"/><path class="j1ljob4as wm-k"/><path class="p-vfdnbwn wm-a"/><path class="uuecqeb2l wm-k"/><path class="b4rbrybwm wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:message-circle-reply-sketch"} {...others} />);
}

export default Component;
