import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/l-6c-pf3j.css';
import '../../css/p/pq0d-nbho.css';
import '../../css/c/c-u6l208e.css';
import '../../css/q/q5m1-s3bm.css';
import '../../css/t/tbiyxbcpv.css';
import '../../css/t/t8j4sib1d.css';
import '../../css/g/gh2b-xbjs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="l-6c-pf3j"/><path class="pq0d-nbho"/><path class="c-u6l208e"/><path class="q5m1-s3bm"/><path class="tbiyxbcpv"/><path class="t8j4sib1d"/><path class="gh2b-xbjs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-add-2-outline"} {...others} />);
}

export default Component;
