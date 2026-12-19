import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/y/yw2wdncae.css';
import '../../css/u/ub8n0rexk.css';
import '../../css/v/vi57_4b7s.css';
import '../../css/r/rwtcfqr7i.css';
import '../../css/u/u-wnkkegs.css';
import '../../css/p/pnrkkrs6i.css';
import '../../css/w/w5c0q2r6t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="yw2wdncae"/><path class="ub8n0rexk"/><path class="vi57_4b7s"/><path class="rwtcfqr7i"/><path class="u-wnkkegs"/><path class="pnrkkrs6i"/><path class="w5c0q2r6t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:building-3-broken"} {...others} />);
}

export default Component;
