import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rq_oj9opp.css';
import '../../css/o/oqrh-d1zm.css';
import '../../css/f/f9k2o4bnn.css';
import '../../css/j/jdtezzk5h.css';
import '../../css/z/z2vwvbb4m.css';
import '../../css/h/hn-648bpk.css';
import '../../css/k/kczvopbzp.css';
import '../../css/l/l0n8k9uib.css';
import '../../css/k/kgkzagbeh.css';
import '../../css/b/bkuo81wsk.css';
import '../../css/e/emwf1ubly.css';
import '../../css/h/h3qnl8b8a.css';
import '../../css/z/zf_qnibrz.css';
import '../../css/w/w3u4_ccyy.css';
import '../../css/h/hhgoj142r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="rq_oj9opp wm-shadow"/><path class="oqrh-d1zm wm-k"/><path class="f9k2o4bnn wm-k"/><path class="jdtezzk5h wm-k"/><path class="wm-k z2vwvbb4m"/><path class="hn-648bpk wm-k"/><path class="kczvopbzp wm-shine"/><path class="l0n8k9uib wm-k"/><path class="kgkzagbeh wm-k"/><path class="bkuo81wsk wm-a"/><path class="emwf1ubly wm-a"/><path class="h3qnl8b8a wm-a"/><path class="wm-a zf_qnibrz"/><path class="w3u4_ccyy wm-a"/><path class="hhgoj142r wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-luxe:brain-circuit"} {...others} />);
}

export default Component;
