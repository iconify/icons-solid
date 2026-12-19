import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/ankz_tjoh.css';
import '../../css/e/e-snfmbth.css';
import '../../css/i/id87399vc.css';
import '../../css/e/eq-adsbtt.css';
import '../../css/w/wqnwdsbla.css';
import '../../css/h/hc5_tbujd.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/v/v3-_gmhyw.css';
import '../../css/z/zd0wp7b0o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ankz_tjoh"/><path class="e-snfmbth"/><path class="id87399vc"/><path class="eq-adsbtt"/><path class="wqnwdsbla"/><path class="hc5_tbujd"/><g class="fj-6xh4wb"><path class="v3-_gmhyw"/><path class="zd0wp7b0o"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:truck-remove-twotone"} {...others} />);
}

export default Component;
