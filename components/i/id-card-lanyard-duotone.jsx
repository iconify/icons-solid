import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/k/knbf89bex.css';
import '../../css/c/ck_pxomsp.css';
import '../../css/o/oer5h_b6t.css';
import '../../css/h/h_yaczbmm.css';
import '../../css/b/bz3g51_fv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="knbf89bex"/><path class="ck_pxomsp"/><path class="oer5h_b6t"/><path class="h_yaczbmm"/><path class="bz3g51_fv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:id-card-lanyard-duotone"} {...others} />);
}

export default Component;
