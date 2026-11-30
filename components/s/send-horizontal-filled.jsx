import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/e/ecgpmj7wq.css';
import '../../css/i/i3fegyr3m.css';
import '../../css/p/p8ld-6tsg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGaziysbpQ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ecgpmj7wq"/></mask><g mask="url(#SVGaziysbpQ)"><path class="i3fegyr3m"/><path class="p8ld-6tsg"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:send-horizontal-filled"} {...others} />);
}

export default Component;
