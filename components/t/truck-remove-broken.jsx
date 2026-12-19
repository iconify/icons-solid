import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n4ncnpb9o.css';
import '../../css/q/qqx3uxbnv.css';
import '../../css/g/gvq8s0rov.css';
import '../../css/i/id87399vc.css';
import '../../css/e/eq-adsbtt.css';
import '../../css/w/wqnwdsbla.css';
import '../../css/h/hc5_tbujd.css';
import '../../css/j/je0yj0n3m.css';
import '../../css/s/s3ongkbmp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="n4ncnpb9o"/><path class="qqx3uxbnv"/><path class="gvq8s0rov"/><path class="id87399vc"/><path class="eq-adsbtt"/><path class="wqnwdsbla"/><path class="hc5_tbujd"/><path class="je0yj0n3m"/><path class="s3ongkbmp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:truck-remove-broken"} {...others} />);
}

export default Component;
