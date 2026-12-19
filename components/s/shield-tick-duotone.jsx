import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/mvyazqpnw.css';
import '../../css/t/twy1nfb7j.css';
import '../../css/e/enw40ubwr.css';
import '../../css/e/eydhoke_f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="mvyazqpnw"/><path class="twy1nfb7j"/></g><path class="enw40ubwr"/><path class="eydhoke_f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shield-tick-duotone"} {...others} />);
}

export default Component;
