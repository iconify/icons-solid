import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yfpcdpbak.css';
import '../../css/c/c_00rbc5u.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/i/i0vcpybzz.css';
import '../../css/y/yw5f1xb9k.css';
import '../../css/i/id1prjbss.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yfpcdpbak"/><path class="c_00rbc5u"/></g><path class="g7faa2bnd"/><path class="i0vcpybzz"/><path class="yw5f1xb9k"/><path class="id1prjbss"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hashtag-duotone"} {...others} />);
}

export default Component;
