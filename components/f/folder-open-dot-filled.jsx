import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/w/w2e6pyb4t.css';
import '../../css/m/m05hdz1cw.css';
import '../../css/b/bozcviofp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGzlT3zccL" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="w2e6pyb4t"/></mask><g mask="url(#SVGzlT3zccL)"><path class="m05hdz1cw"/></g><path class="bozcviofp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:folder-open-dot-filled"} {...others} />);
}

export default Component;
