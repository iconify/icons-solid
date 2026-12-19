import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m1uunkbah.css';
import '../../css/q/qlyna6brx.css';
import '../../css/i/id87399vc.css';
import '../../css/e/eq-adsbtt.css';
import '../../css/w/wqnwdsbla.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m1uunkbah"/><path class="qlyna6brx"/><path class="id87399vc"/><path class="eq-adsbtt"/><path class="wqnwdsbla"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:truck-broken"} {...others} />);
}

export default Component;
