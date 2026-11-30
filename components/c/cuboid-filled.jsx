import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/i/iizyktbds.css';
import '../../css/s/s4haxzbkg.css';
import '../../css/h/h2inks1qd.css';
import '../../css/t/t50u13bhc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG0YvCKcRG" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="iizyktbds"/><path class="s4haxzbkg"/></mask><g mask="url(#SVG0YvCKcRG)"><path class="h2inks1qd"/><path class="t50u13bhc"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cuboid-filled"} {...others} />);
}

export default Component;
