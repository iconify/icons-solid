import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/p/pjpjzh7ud.css';
import '../../css/v/vccy1p-tv.css';
import '../../css/h/hs1wfsb-y.css';
import '../../css/f/f5xvc1b6g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="pjpjzh7ud"/><path class="vccy1p-tv"/></g><path class="hs1wfsb-y"/><path class="f5xvc1b6g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:medal-duotone"} {...others} />);
}

export default Component;
