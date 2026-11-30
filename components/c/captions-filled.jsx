import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/e/e__4zml9w.css';
import '../../css/d/d3_zj8bin.css';
import '../../css/u/uj0k7jkdr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG7Gw8Vbjt" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="e__4zml9w"/></mask><g mask="url(#SVG7Gw8Vbjt)"><path class="d3_zj8bin"/><path class="uj0k7jkdr"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:captions-filled"} {...others} />);
}

export default Component;
