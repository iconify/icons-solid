import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/f/faw_t2sij.css';
import '../../css/o/o5kpegb8p.css';
import '../../css/z/zli59_b5z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGOy3POdCt" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="faw_t2sij"/></mask><g mask="url(#SVGOy3POdCt)"><path class="o5kpegb8p"/></g><path class="zli59_b5z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:eraser-filled"} {...others} />);
}

export default Component;
