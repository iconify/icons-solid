import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/g/g084il7sq.css';
import '../../css/b/bytrckb5o.css';
import '../../css/v/vstdl7byx.css';
import '../../css/p/pyykgubwo.css';
import '../../css/d/ddoimbbue.css';
import '../../css/t/t1jve5bwh.css';
import '../../css/a/a5pd_jbsh.css';
import '../../css/d/d_v-ribyf.css';
import '../../css/v/ve37y-big.css';
import '../../css/t/tn4b53kci.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="g084il7sq wm-shadow"/><path class="bytrckb5o wm-s"/><path class="vstdl7byx wm-shadow"/><path class="pyykgubwo"/><path class="ddoimbbue"/><path class="t1jve5bwh"/><path class="a5pd_jbsh"/><path class="d_v-ribyf wm-s"/><path class="ve37y-big wm-s"/><path class="tn4b53kci wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:paper-fan"} {...others} />);
}

export default Component;
