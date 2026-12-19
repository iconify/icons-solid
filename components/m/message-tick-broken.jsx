import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e13nu0vvi.css';
import '../../css/l/lacmed98p.css';
import '../../css/p/pii-icboy.css';
import '../../css/f/flwcoaciz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="e13nu0vvi"/><path class="lacmed98p"/><path class="pii-icboy"/><path class="flwcoaciz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-tick-broken"} {...others} />);
}

export default Component;
