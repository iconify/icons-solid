import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kxyw5nu0c.css';
import '../../css/h/ho7dvbcuz.css';
import '../../css/b/bqik27bxa.css';
import '../../css/o/o_g4_hdly.css';
import '../../css/h/h5aasnoaq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="kxyw5nu0c"/><path class="ho7dvbcuz"/><path class="bqik27bxa"/><path class="o_g4_hdly"/><path class="h5aasnoaq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:bean-off-duotone"} {...others} />);
}

export default Component;
