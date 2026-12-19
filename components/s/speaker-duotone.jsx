import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/e/e6-g3fbki.css';
import '../../css/i/i125ewlen.css';
import '../../css/r/r1_xg-bhv.css';
import '../../css/g/g0xvefbgs.css';
import '../../css/u/u4hb6juai.css';
import '../../css/o/o73y52-xb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="e6-g3fbki"/><path class="i125ewlen"/><path class="r1_xg-bhv"/></g><path class="g0xvefbgs"/><path class="u4hb6juai"/><path class="o73y52-xb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:speaker-duotone"} {...others} />);
}

export default Component;
