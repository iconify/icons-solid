import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/x/xihnb7bpq.css';
import '../../css/w/w9e7fcw_x.css';
import '../../css/d/d5f3uqw_p.css';
import '../../css/m/m0w9ellyr.css';
import '../../css/i/irrffbcbq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG4uJx3c1T" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="xihnb7bpq"/><path class="w9e7fcw_x"/><path class="d5f3uqw_p"/></mask><g mask="url(#SVG4uJx3c1T)"><path class="m0w9ellyr"/><path class="irrffbcbq"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:columns-4-filled"} {...others} />);
}

export default Component;
