import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/w/wu_0q3fju.css';
import '../../css/h/hokzxkbtp.css';
import '../../css/v/v9_ib7bpy.css';
import '../../css/s/seyjgb31m.css';
import '../../css/s/sj8voab0n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="wm-deco wu_0q3fju"/><path class="hokzxkbtp wm-deco"/><path class="v9_ib7bpy wm-k"/><path class="seyjgb31m wm-a"/><path class="sj8voab0n wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:taco-blueprint"} {...others} />);
}

export default Component;
