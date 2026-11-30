import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/f/fcufmeb8j.css';
import '../../css/j/jw-q84b-c.css';
import '../../css/k/ki-1m4b1n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGOfhEkbpL" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="fcufmeb8j"/></mask><g mask="url(#SVGOfhEkbpL)"><path class="jw-q84b-c"/><path class="ki-1m4b1n"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:folder-bookmark-filled"} {...others} />);
}

export default Component;
