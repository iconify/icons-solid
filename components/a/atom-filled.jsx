import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/x/x-4au9b7i.css';
import '../../css/r/rlixbbcdy.css';
import '../../css/u/ulvfk_bsb.css';
import '../../css/t/t34oky0ic.css';
import '../../css/c/c9w9evh0k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGknyOdceg" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="x-4au9b7i"/></mask><g mask="url(#SVGknyOdceg)"><path class="rlixbbcdy"/><path class="ulvfk_bsb"/><path class="t34oky0ic"/><path class="c9w9evh0k"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:atom-filled"} {...others} />);
}

export default Component;
