import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/s6k-hbbgw.css';
import '../../css/c/cbnfp92hw.css';
import '../../css/c/c7ea1dbky.css';
import '../../css/x/x9a0czblg.css';
import '../../css/c/ct7bm1idj.css';
import '../../css/k/kuyy5ybfs.css';
import '../../css/q/qsfmyjmai.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="s6k-hbbgw wm-k"/><path class="cbnfp92hw wm-k"/><path class="c7ea1dbky wm-k"/><path class="wm-shadow x9a0czblg"/><path class="ct7bm1idj wm-shine"/><path class="kuyy5ybfs wm-shine"/><path class="qsfmyjmai wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-valentine:book-heart"} {...others} />);
}

export default Component;
