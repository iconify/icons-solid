import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a3lm-_beo.css';
import '../../css/g/ginza3b0e.css';
import '../../css/c/cy_dd0buk.css';
import '../../css/p/p_bze8h1a.css';
import '../../css/a/aqdbg2upz.css';
import '../../css/y/yb4p9u20h.css';
import '../../css/e/edwmq70we.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a3lm-_beo"/><path class="ginza3b0e"/><path class="cy_dd0buk"/><path class="p_bze8h1a"/><path class="aqdbg2upz"/><path class="yb4p9u20h"/><path class="edwmq70we"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:watch-status-broken"} {...others} />);
}

export default Component;
