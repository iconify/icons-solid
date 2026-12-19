import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g-wdzxl3x.css';
import '../../css/v/v42zpuq6g.css';
import '../../css/v/vr3cakb4q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="g-wdzxl3x"/><path class="v42zpuq6g"/><path class="vr3cakb4q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:nem-xem-outline"} {...others} />);
}

export default Component;
