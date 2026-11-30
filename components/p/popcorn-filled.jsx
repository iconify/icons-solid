import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/o/o7j7r-eul.css';
import '../../css/e/eo9m7xbmu.css';
import '../../css/z/zksa2gfxm.css';
import '../../css/b/bs5vd01ch.css';
import '../../css/g/gjs6zqb7z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGJXuFcnEe" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="o7j7r-eul"/><path class="eo9m7xbmu"/></mask><g mask="url(#SVGJXuFcnEe)"><path class="zksa2gfxm"/><path class="bs5vd01ch"/></g><path class="gjs6zqb7z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:popcorn-filled"} {...others} />);
}

export default Component;
