import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/a/a_3o88bxn.css';
import '../../css/z/zs550_bqu.css';
import '../../css/a/a_n6vsbda.css';
import '../../css/s/skpxhtfro.css';
import '../../css/g/gy6rrrbuk.css';
import '../../css/u/u8o2wwbff.css';
import '../../css/u/ux3cmdb3q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="a_3o88bxn"/><path clip-rule="evenodd" class="zs550_bqu"/><path class="a_n6vsbda"/></g><path class="skpxhtfro"/><path class="gy6rrrbuk"/><path class="u8o2wwbff"/><path class="ux3cmdb3q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sms-search-duotone"} {...others} />);
}

export default Component;
