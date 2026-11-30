import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/p/petj3_b-w.css';
import '../../css/r/rrw7lcb5s.css';
import '../../css/c/c-l5mgbpv.css';
import '../../css/g/grz6d0bth.css';
import '../../css/b/buwo1l_9e.css';
import '../../css/t/tszh4yb9k.css';
import '../../css/q/qxtbfbc4o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG6JeGHbbD" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="petj3_b-w"/><path class="rrw7lcb5s"/><path class="c-l5mgbpv"/></mask><g mask="url(#SVG6JeGHbbD)"><path class="grz6d0bth"/><path class="buwo1l_9e"/></g><path class="tszh4yb9k"/><path class="qxtbfbc4o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:hockey-stick-filled"} {...others} />);
}

export default Component;
