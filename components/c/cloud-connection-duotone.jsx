import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/c/cjjhb3v6k.css';
import '../../css/p/p_f8b69ez.css';
import '../../css/r/r6txdccjs.css';
import '../../css/u/u_yw4nkvw.css';
import '../../css/b/bkf0fjb2e.css';
import '../../css/w/w7jiilbnl.css';
import '../../css/p/pj_ncwbhu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="cjjhb3v6k"/><path class="p_f8b69ez"/></g><path class="r6txdccjs"/><path class="u_yw4nkvw"/><path class="bkf0fjb2e"/><path class="w7jiilbnl"/><path class="pj_ncwbhu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cloud-connection-duotone"} {...others} />);
}

export default Component;
