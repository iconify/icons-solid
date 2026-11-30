import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/v/vkag6eb7b.css';
import '../../css/c/ckisu6j2d.css';
import '../../css/y/ypvkfgblx.css';
import '../../css/l/l3tkrzbjz.css';
import '../../css/v/v8d0sx5wa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGUIKDRd1k" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="vkag6eb7b"/></mask><g mask="url(#SVGUIKDRd1k)"><path class="ckisu6j2d"/><path class="ypvkfgblx"/></g><path class="l3tkrzbjz"/><path class="v8d0sx5wa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:watch-filled"} {...others} />);
}

export default Component;
