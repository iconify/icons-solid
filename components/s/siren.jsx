import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/r/rro71smne.css';
import '../../css/x/xsvfc_bgs.css';
import '../../css/o/occzvhbea.css';
import '../../css/y/ymru9nbiq.css';
import '../../css/x/xmeyq1bss.css';
import '../../css/l/lisx4xbvx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="rro71smne"/><path class="wm-shine xsvfc_bgs"/><path class="occzvhbea wm-k"/><path class="wm-a ymru9nbiq"/><path class="wm-s xmeyq1bss"/><path class="lisx4xbvx wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:siren"} {...others} />);
}

export default Component;
