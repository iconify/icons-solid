import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/t/tezvdt2bj.css';
import '../../css/s/s56cn7b2r.css';
import '../../css/x/xupe0ib4r.css';
import '../../css/c/couzmfnmk.css';
import '../../css/v/vak0w_qjv.css';
import '../../css/z/zhgrvlbix.css';
import '../../css/q/qeryb55sk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="tezvdt2bj wm-deco"/><path class="s56cn7b2r wm-deco"/><path class="wm-deco xupe0ib4r"/><path class="couzmfnmk wm-k"/><path class="vak0w_qjv wm-a"/><path class="wm-k zhgrvlbix"/><path class="qeryb55sk wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:forklift-blueprint"} {...others} />);
}

export default Component;
