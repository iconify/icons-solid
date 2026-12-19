import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x56pxf7pq.css';
import '../../css/l/lyh5sblad.css';
import '../../css/c/cpt90lbek.css';
import '../../css/l/l-qadbb-m.css';
import '../../css/g/g62zw6iau.css';
import '../../css/g/g79u7p4cs.css';
import '../../css/c/cs3a809hy.css';
import '../../css/d/d5g-6f4gk.css';
import '../../css/f/f6n7m6ckk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="x56pxf7pq"/><path class="lyh5sblad"/><path class="cpt90lbek"/><path class="l-qadbb-m"/><path class="g62zw6iau"/><path class="g79u7p4cs"/><path class="cs3a809hy"/><path class="d5g-6f4gk"/><path class="f6n7m6ckk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bank-outline"} {...others} />);
}

export default Component;
