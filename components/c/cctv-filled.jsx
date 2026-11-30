import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/i/ioi-8j4cn.css';
import '../../css/k/kpeugvbhz.css';
import '../../css/a/aew6eellw.css';
import '../../css/o/oqdvbnbav.css';
import '../../css/h/h3nzbxbbp.css';
import '../../css/g/gflairbtv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGnCgT7c2H" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ioi-8j4cn"/></mask><g mask="url(#SVGnCgT7c2H)"><path class="kpeugvbhz"/><path class="aew6eellw"/></g><path class="oqdvbnbav"/><path class="h3nzbxbbp"/><path class="gflairbtv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cctv-filled"} {...others} />);
}

export default Component;
