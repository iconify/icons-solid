import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/ulbwtyt-s.css';
import '../../css/f/fhr_90i3h.css';
import '../../css/w/wkfeleoip.css';
import '../../css/j/jufddjz8r.css';
import '../../css/d/dw-ts3b7u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ulbwtyt-s"/><path class="fhr_90i3h"/><path class="wkfeleoip"/><path class="jufddjz8r"/><path class="dw-ts3b7u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:direct-broken"} {...others} />);
}

export default Component;
