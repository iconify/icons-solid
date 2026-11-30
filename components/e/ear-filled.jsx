import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/f/f90q8oi8t.css';
import '../../css/z/zgn6-1bta.css';
import '../../css/e/e14kgybxc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGTZnfBeqC" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="f90q8oi8t"/></mask><g mask="url(#SVGTZnfBeqC)"><path class="zgn6-1bta"/></g><path class="e14kgybxc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:ear-filled"} {...others} />);
}

export default Component;
