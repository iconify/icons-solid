import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xai3qibjf.css';
import '../../css/e/e3wulhx1w.css';
import '../../css/b/bzlm84b_m.css';
import '../../css/i/i3nro56ck.css';
import '../../css/x/x9vgz1yna.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="xai3qibjf"/><path class="e3wulhx1w"/><path class="bzlm84b_m"/><path class="i3nro56ck"/><path class="x9vgz1yna"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ui8-broken"} {...others} />);
}

export default Component;
