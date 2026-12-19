import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/b/b9bpcdbcd.css';
import '../../css/p/plweirbkg.css';
import '../../css/z/zwayafbdw.css';
import '../../css/u/u8o2wwbff.css';
import '../../css/u/ux3cmdb3q.css';
import '../../css/n/nj_wbjbwu.css';
import '../../css/m/mx1spiggi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="b9bpcdbcd"/><path class="plweirbkg"/></g><path class="zwayafbdw"/><path class="u8o2wwbff"/><path class="ux3cmdb3q"/><path class="nj_wbjbwu"/><path class="mx1spiggi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-search-duotone"} {...others} />);
}

export default Component;
