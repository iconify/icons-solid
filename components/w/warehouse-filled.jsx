import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/cny7ao7lk.css';
import '../../css/q/qpkqk4ygb.css';
import '../../css/c/cfj4a1b6z.css';
import '../../css/d/dc62083vp.css';
import '../../css/x/xhudusbgy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGKsgXJd6i" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="cny7ao7lk"/><path class="qpkqk4ygb"/><path class="cfj4a1b6z"/></mask><g mask="url(#SVGKsgXJd6i)"><path class="dc62083vp"/><path class="xhudusbgy"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:warehouse-filled"} {...others} />);
}

export default Component;
