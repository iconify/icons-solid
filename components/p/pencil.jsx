import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/s/s755496ey.css';
import '../../css/w/wddue4ktz.css';
import '../../css/k/ks4-y13_t.css';
import '../../css/x/xylxbi68f.css';
import '../../css/m/mkxt1ktfx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="s755496ey"/><path class="wddue4ktz wm-shine"/><path class="ks4-y13_t wm-k"/><path class="wm-a xylxbi68f"/><path class="mkxt1ktfx wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:pencil"} {...others} />);
}

export default Component;
