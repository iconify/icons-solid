import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/f/fudxleblz.css';
import '../../css/j/ji_kpbc0c.css';
import '../../css/l/lgc8ahbhf.css';
import '../../css/m/m6cj1f41l.css';
import '../../css/b/bti2r1vqo.css';
import '../../css/h/h_cbj_ofq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="fudxleblz"/><path class="ji_kpbc0c"/><path class="lgc8ahbhf"/><path class="m6cj1f41l"/><path class="bti2r1vqo"/><path class="h_cbj_ofq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:git-pull-request-draft"} {...others} />);
}

export default Component;
