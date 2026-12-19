import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b4mvxic3w.css';
import '../../css/d/d_t4acbrw.css';
import '../../css/i/id87399vc.css';
import '../../css/e/eq-adsbtt.css';
import '../../css/w/wqnwdsbla.css';
import '../../css/v/ve8lfus9o.css';
import '../../css/h/hr1s86itx.css';
import '../../css/r/rvxe24bdc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b4mvxic3w"/><path class="d_t4acbrw"/><path class="id87399vc"/><path class="eq-adsbtt"/><path class="wqnwdsbla"/><path class="ve8lfus9o"/><path class="hr1s86itx"/><path class="rvxe24bdc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:truck-fast-twotone"} {...others} />);
}

export default Component;
