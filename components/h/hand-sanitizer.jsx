import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/b/bfk-11fxv.css';
import '../../css/x/xgyiyxbvg.css';
import '../../css/p/pct9yy2hy.css';
import '../../css/v/vu5joebat.css';
import '../../css/x/xea1882qz.css';
import '../../css/d/d88nyzisv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="bfk-11fxv"/><path class="xgyiyxbvg"/><path class="pct9yy2hy wm-shine"/><path class="vu5joebat wm-k"/><path class="wm-a xea1882qz"/><path class="d88nyzisv wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:hand-sanitizer"} {...others} />);
}

export default Component;
