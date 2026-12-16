import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fojojjb2w.css';
import '../../css/j/jx-a3c1hc.css';
import '../../css/x/xekm7f5ic.css';
import '../../css/p/p9j4_qb_w.css';
import '../../css/l/lv448ebbj.css';
import '../../css/o/othg01bdp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="fojojjb2w"><path class="jx-a3c1hc wm-shadow"/><path class="wm-shadow xekm7f5ic"/><path class="p9j4_qb_w wm-k"/><path class="lv448ebbj wm-k"/><path class="othg01bdp wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:address-book"} {...others} />);
}

export default Component;
