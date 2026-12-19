import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wgkyi2b3y.css';
import '../../css/t/tmk68tkeb.css';
import '../../css/w/w7xvvbv8l.css';
import '../../css/s/snpzmv6mr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wgkyi2b3y"/><path class="tmk68tkeb"/><path class="w7xvvbv8l"/><path class="snpzmv6mr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:align-bottom-broken"} {...others} />);
}

export default Component;
