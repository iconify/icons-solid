import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/w/w39mj221z.css';
import '../../css/l/lv02s_jhk.css';
import '../../css/w/wcge3qbdv.css';
import '../../css/y/y0_15_1dp.css';
import '../../css/o/ot8yzyb7e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG6sZ4EcYY" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="w39mj221z"/><path class="lv02s_jhk"/><path class="wcge3qbdv"/></mask><g mask="url(#SVG6sZ4EcYY)"><path class="y0_15_1dp"/></g><path class="ot8yzyb7e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:book-audio-filled"} {...others} />);
}

export default Component;
