import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/a/aahvpzb-z.css';
import '../../css/f/fcmoyqbmm.css';
import '../../css/q/q_woa3n-a.css';
import '../../css/i/iwjo-q25r.css';
import '../../css/b/bg_iq_1or.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="aahvpzb-z"/><path class="fcmoyqbmm"/></g><path class="q_woa3n-a"/><path class="iwjo-q25r"/><path class="bg_iq_1or"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:lamp-duotone"} {...others} />);
}

export default Component;
