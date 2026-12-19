import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fuax138ui.css';
import '../../css/k/k5ib37bkk.css';
import '../../css/e/ek0py7b_f.css';
import '../../css/b/btpbx_hls.css';
import '../../css/w/wrsyiqdxm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="fuax138ui"/><path class="k5ib37bkk"/><path class="ek0py7b_f"/><path class="btpbx_hls"/><path class="wrsyiqdxm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:magicpen-outline"} {...others} />);
}

export default Component;
