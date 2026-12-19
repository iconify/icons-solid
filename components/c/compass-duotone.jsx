import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/d/dlkt7j5jj.css';
import '../../css/n/n4b2l_bjv.css';
import '../../css/h/hplwf0ofs.css';
import '../../css/f/f4em7-74t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="dlkt7j5jj"/><path class="n4b2l_bjv"/></g><path class="hplwf0ofs"/><path class="f4em7-74t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:compass-duotone"} {...others} />);
}

export default Component;
