import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qpgrj2rnq.css';
import '../../css/k/kc59x2b8m.css';
import '../../css/a/apit_acch.css';
import '../../css/u/uurxrmb4t.css';
import '../../css/e/e4huvq9ck.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="qpgrj2rnq"/><path class="kc59x2b8m"/><path class="apit_acch"/><path class="uurxrmb4t"/><path class="e4huvq9ck"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:eye-slash-bulk"} {...others} />);
}

export default Component;
