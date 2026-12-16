import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/yu572pb4q.css';
import '../../css/q/qj-xhdb-y.css';
import '../../css/r/rc2zeibdy.css';
import '../../css/x/xt_5y7yfn.css';
import '../../css/g/gr14qhb5f.css';
import '../../css/n/nf1s2gbnn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="wm-k yu572pb4q"/><path class="qj-xhdb-y wm-deco"/><path class="rc2zeibdy wm-k"/><path class="wm-k xt_5y7yfn"/><path class="gr14qhb5f wm-shadow"/><path class="nf1s2gbnn wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-valentine:file-heart"} {...others} />);
}

export default Component;
