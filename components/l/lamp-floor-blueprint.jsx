import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/h/hs_8gjr6f.css';
import '../../css/y/yxh0ss5vy.css';
import '../../css/o/o3ggb2czz.css';
import '../../css/t/tta0kzc7q.css';
import '../../css/j/jak4b-b5c.css';
import '../../css/v/vifgdbbhb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="hs_8gjr6f wm-deco"/><path class="wm-deco yxh0ss5vy"/><path class="o3ggb2czz wm-deco"/><path class="tta0kzc7q wm-k"/><path class="jak4b-b5c wm-a"/><path class="vifgdbbhb wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:lamp-floor-blueprint"} {...others} />);
}

export default Component;
