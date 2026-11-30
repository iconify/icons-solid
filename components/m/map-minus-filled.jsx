import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/d/dzg6xxbtl.css';
import '../../css/u/u8jz3xbbl.css';
import '../../css/p/p0rqh8ddc.css';
import '../../css/l/l-4boj7cl.css';
import '../../css/o/ogac021hk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG3iMXtclt" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="dzg6xxbtl"/><path class="u8jz3xbbl"/></mask><g mask="url(#SVG3iMXtclt)"><path class="p0rqh8ddc"/></g><path class="l-4boj7cl"/><path class="ogac021hk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:map-minus-filled"} {...others} />);
}

export default Component;
