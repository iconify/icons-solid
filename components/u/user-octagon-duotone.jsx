import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/s/sf4t1nbks.css';
import '../../css/d/dtrvxwmis.css';
import '../../css/t/t2h36_btm.css';
import '../../css/d/dnz1lch1z.css';
import '../../css/m/mk8l-l3zu.css';
import '../../css/e/em1ytp8us.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="sf4t1nbks"/><path class="dtrvxwmis"/><path class="t2h36_btm"/></g><path class="dnz1lch1z"/><path class="mk8l-l3zu"/><path class="em1ytp8us"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:user-octagon-duotone"} {...others} />);
}

export default Component;
