import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pydbh-b2j.css';
import '../../css/e/eejdtzbtg.css';
import '../../css/n/n9eynabba.css';
import '../../css/w/wvtaks09a.css';
import '../../css/q/qhuuo9y_c.css';
import '../../css/y/yuafjfo2y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pydbh-b2j"/><path class="eejdtzbtg"/><path class="n9eynabba"/><path class="wvtaks09a"/><path class="qhuuo9y_c"/><path class="yuafjfo2y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-recive-broken"} {...others} />);
}

export default Component;
