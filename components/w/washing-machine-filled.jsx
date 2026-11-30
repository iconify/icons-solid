import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/u5am3rb7y.css';
import '../../css/s/sx061_bat.css';
import '../../css/r/r3p_1vb4o.css';
import '../../css/e/ey-1z344s.css';
import '../../css/y/ynbba7b-u.css';
import '../../css/e/e-6banm9o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGbvMDicyB" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="u5am3rb7y"/><path class="sx061_bat"/><path class="r3p_1vb4o"/></mask><g mask="url(#SVGbvMDicyB)"><path class="ey-1z344s"/><path class="ynbba7b-u"/></g><path class="e-6banm9o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:washing-machine-filled"} {...others} />);
}

export default Component;
