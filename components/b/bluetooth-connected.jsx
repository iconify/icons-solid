import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/c/cq8ylubzw.css';
import '../../css/s/s9etivblf.css';
import '../../css/h/h3tcbwu_s.css';
import '../../css/v/vuphhy0uj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="cq8ylubzw"/><path class="s9etivblf wm-k"/><path class="h3tcbwu_s wm-a"/><path class="vuphhy0uj wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:bluetooth-connected"} {...others} />);
}

export default Component;
