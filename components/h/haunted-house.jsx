import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/r/rlveks79l.css';
import '../../css/g/gzvg07bqm.css';
import '../../css/i/i14gsfaam.css';
import '../../css/e/e_jff8bhh.css';
import '../../css/w/w8yvjcbux.css';
import '../../css/t/tty7jjt4a.css';
import '../../css/z/z6qz-q-6p.css';
import '../../css/p/pwf2w9c3u.css';
import '../../css/v/v7v8kn2us.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="rlveks79l wm-shadow"/><path class="gzvg07bqm wm-s"/><path class="i14gsfaam wm-shadow"/><path class="e_jff8bhh"/><path class="w8yvjcbux"/><path class="tty7jjt4a"/><path class="wm-s z6qz-q-6p"/><path class="pwf2w9c3u wm-s"/><path class="v7v8kn2us wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:haunted-house"} {...others} />);
}

export default Component;
