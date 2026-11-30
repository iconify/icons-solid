import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/cbrydfv-t.css';
import '../../css/w/w607roban.css';
import '../../css/p/pei12n1-u.css';
import '../../css/w/wu2d0yzfv.css';
import '../../css/p/p1v0r6zym.css';
import '../../css/q/q22ybybsc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGwVXw3bbp" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="cbrydfv-t"/><path class="w607roban"/><path class="pei12n1-u"/><path class="wu2d0yzfv"/></mask><g mask="url(#SVGwVXw3bbp)"><path class="p1v0r6zym"/><path class="q22ybybsc"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:rugby-ball-filled"} {...others} />);
}

export default Component;
