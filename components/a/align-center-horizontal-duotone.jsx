import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ilxcqcxgf.css';
import '../../css/e/efkwvht_q.css';
import '../../css/j/j1x6c3b3u.css';
import '../../css/r/rx7f1xb6z.css';
import '../../css/q/q8snv9kgn.css';
import '../../css/x/x26a8iq1c.css';
import '../../css/n/nkbexobcx.css';
import '../../css/k/k8m_k4b6k.css';
import '../../css/s/s006q5byj.css';
import '../../css/e/ejbrflbca.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ilxcqcxgf"/><path class="efkwvht_q"/><path class="j1x6c3b3u"/><path class="rx7f1xb6z"/><path class="q8snv9kgn"/><path class="x26a8iq1c"/><path class="nkbexobcx"/><path class="k8m_k4b6k"/><path class="s006q5byj"/><path class="ejbrflbca"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:align-center-horizontal-duotone"} {...others} />);
}

export default Component;
