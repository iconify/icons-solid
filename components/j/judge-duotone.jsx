import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/n/ny7p50b8p.css';
import '../../css/f/fs5pnw42y.css';
import '../../css/n/num7a6bwg.css';
import '../../css/r/rmccdy1jv.css';
import '../../css/g/g4sd65bht.css';
import '../../css/c/coaojkb2a.css';
import '../../css/i/ij6yfcc4s.css';
import '../../css/a/a0nhv7b8r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ny7p50b8p"/><path class="fs5pnw42y"/><path class="num7a6bwg"/><path class="rmccdy1jv"/></g><path class="g4sd65bht"/><path class="coaojkb2a"/><path class="ij6yfcc4s"/><path class="a0nhv7b8r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:judge-duotone"} {...others} />);
}

export default Component;
