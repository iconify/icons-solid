import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/m/mfgbmlb5h.css';
import '../../css/z/zgg0azlly.css';
import '../../css/x/xskwf3b6q.css';
import '../../css/c/cctzrl-0g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="mfgbmlb5h"/><path class="wm-k zgg0azlly"/><path class="wm-a xskwf3b6q"/><path class="cctzrl-0g wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:atom"} {...others} />);
}

export default Component;
