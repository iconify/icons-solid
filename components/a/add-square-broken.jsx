import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lnmy3ubve.css';
import '../../css/q/qk5q1is5o.css';
import '../../css/d/dv6re0b-t.css';
import '../../css/f/f0jxnpbln.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lnmy3ubve"/><path class="qk5q1is5o"/><path class="dv6re0b-t"/><path class="f0jxnpbln"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:add-square-broken"} {...others} />);
}

export default Component;
