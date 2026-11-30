import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/m/my0h1ub5j.css';
import '../../css/r/rq0jioj_b.css';
import '../../css/f/f-c1j0pgo.css';
import '../../css/i/i_noixbhb.css';
import '../../css/u/ugt99iu2v.css';
import '../../css/v/v6c2qmy-t.css';
import '../../css/i/ibtwyhpfq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGDxNeZRtE" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="my0h1ub5j"/></mask><g mask="url(#SVGDxNeZRtE)"><path class="rq0jioj_b"/><path class="f-c1j0pgo"/></g><path class="i_noixbhb"/><path class="ugt99iu2v"/><path class="v6c2qmy-t"/><path class="ibtwyhpfq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:pencil-ruler-filled"} {...others} />);
}

export default Component;
