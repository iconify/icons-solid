import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/q/qggch6d7j.css';
import '../../css/c/cfu2lu2-k.css';
import '../../css/j/j82ilebfh.css';
import '../../css/f/f6yct5byb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="qggch6d7j"/><path class="cfu2lu2-k"/><path class="j82ilebfh"/><path class="f6yct5byb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:tag-cross-broken"} {...others} />);
}

export default Component;
