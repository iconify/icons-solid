import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/x/xuk00fjhh.css';
import '../../css/x/xp-76cptm.css';
import '../../css/a/ahn-2ppoh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="wm-k xuk00fjhh"/><path class="wm-a xp-76cptm"/><path class="ahn-2ppoh wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:minimize"} {...others} />);
}

export default Component;
