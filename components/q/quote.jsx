import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/l/lmdbi8btb.css';
import '../../css/v/vx_nrcuzu.css';
import '../../css/e/ep4fu9b9w.css';
import '../../css/m/mkxt1ktfx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="lmdbi8btb"/><path class="vx_nrcuzu wm-shine"/><path class="ep4fu9b9w"/><path class="mkxt1ktfx wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:quote"} {...others} />);
}

export default Component;
