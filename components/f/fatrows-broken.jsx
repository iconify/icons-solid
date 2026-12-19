import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wlk3f2bfb.css';
import '../../css/i/ihh9w1bds.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wlk3f2bfb"/><path class="ihh9w1bds"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:fatrows-broken"} {...others} />);
}

export default Component;
