import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/b/bf3fu2b5z.css';
import '../../css/j/j7y8z7b7h.css';
import '../../css/z/z3gzwhb7b.css';
import '../../css/y/y0_15_1dp.css';
import '../../css/o/ot8yzyb7e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGCzqMxenZ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="bf3fu2b5z"/><path class="j7y8z7b7h"/><path class="z3gzwhb7b"/></mask><g mask="url(#SVGCzqMxenZ)"><path class="y0_15_1dp"/></g><path class="ot8yzyb7e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:book-headphones-filled"} {...others} />);
}

export default Component;
