import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/n/nbj9h_znk.css';
import '../../css/v/vozbzac0v.css';
import '../../css/s/s0z7tdbcu.css';
import '../../css/s/sbnzdzbbh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="nbj9h_znk"/><path class="vozbzac0v wm-k"/><path class="s0z7tdbcu wm-a"/><path class="sbnzdzbbh wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:person-running"} {...others} />);
}

export default Component;
