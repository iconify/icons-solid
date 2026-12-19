import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/whkzxccne.css';
import '../../css/x/x26uvrb9t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="whkzxccne"/><path class="x26uvrb9t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:location-tick-broken"} {...others} />);
}

export default Component;
