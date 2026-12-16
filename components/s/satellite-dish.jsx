import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/b/bt7187b8m.css';
import '../../css/m/mn8dwnb6q.css';
import '../../css/q/q7p8iqxnx.css';
import '../../css/b/b3unkwnbk.css';
import '../../css/v/vjc0jibin.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="bt7187b8m"/><path class="mn8dwnb6q wm-k"/><path class="q7p8iqxnx wm-a"/><path class="b3unkwnbk wm-s"/><path class="vjc0jibin wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:satellite-dish"} {...others} />);
}

export default Component;
