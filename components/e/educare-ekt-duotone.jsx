import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/e/e51fhlm0r.css';
import '../../css/n/n3-lgzbsp.css';
import '../../css/n/nhrvz8b-n.css';
import '../../css/x/x2l3d1bnt.css';
import '../../css/c/c4bi7lg3v.css';
import '../../css/s/sj5f55b_d.css';
import '../../css/b/bn790qb4b.css';
import '../../css/o/olymhbzbn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="e51fhlm0r"/><path class="n3-lgzbsp"/><path class="nhrvz8b-n"/><path class="x2l3d1bnt"/></g><path class="c4bi7lg3v"/><path class="sj5f55b_d"/><path class="bn790qb4b"/><path class="olymhbzbn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:educare-ekt-duotone"} {...others} />);
}

export default Component;
