import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/n/njjdvjfth.css';
import '../../css/b/bp58zb_pl.css';
import '../../css/v/v3kkecbas.css';
import '../../css/z/z9-oi4oel.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/l/laqalru6i.css';
import '../../css/u/uz_wy8bys.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="njjdvjfth"/><path class="bp58zb_pl"/><path class="v3kkecbas"/><path class="z9-oi4oel"/><g class="n52mgrb1s"><path class="laqalru6i"/><path class="uz_wy8bys"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-remove-2-twotone"} {...others} />);
}

export default Component;
