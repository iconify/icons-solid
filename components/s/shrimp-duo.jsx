import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c8d-1dxbo.css';
import '../../css/q/qvwh1lpav.css';
import '../../css/c/cgvqwnibi.css';
import '../../css/z/z8ecqj4oo.css';
import '../../css/q/qs55lhxfw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="c8d-1dxbo wm-k"/><path class="qvwh1lpav wm-a"/><path class="cgvqwnibi wm-k"/><path class="wm-a z8ecqj4oo"/><path class="qs55lhxfw wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:shrimp-duo"} {...others} />);
}

export default Component;
