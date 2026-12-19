import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r7izizjde.css';
import '../../css/q/qgrv6zbne.css';
import '../../css/y/ys-_42b8r.css';
import '../../css/c/c0gypbb3b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="r7izizjde"/><path class="qgrv6zbne"/><path class="ys-_42b8r"/><path class="c0gypbb3b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-text-broken"} {...others} />);
}

export default Component;
