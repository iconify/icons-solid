import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/y/yedtu3oav.css';
import '../../css/a/aqnz0ccrt.css';
import '../../css/p/pjilptboh.css';
import '../../css/t/t_9he3b8t.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGRBv0BbBF" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="yedtu3oav"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="aqnz0ccrt"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="pjilptboh"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="t_9he3b8t"/></g></mask><rect mask="url(#SVGRBv0BbBF)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:move-3d-filled"} {...others} />);
}

export default Component;
