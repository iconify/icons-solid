import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vxujaib2s.css';
import '../../css/p/pnjwrkbzl.css';
import '../../css/p/pl1dh3buf.css';
import '../../css/d/dhi2nvb8t.css';
import '../../css/k/k201meycl.css';
import '../../css/q/q9dknlojm.css';
import '../../css/h/hm0k6vjes.css';
import '../../css/j/jkzz9xjfs.css';
import '../../css/w/w1wsb1_gf.css';
import '../../css/d/dmf-ucc8f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="vxujaib2s"/><path class="pnjwrkbzl"/><path class="pl1dh3buf"/><path class="dhi2nvb8t"/><path class="k201meycl"/><path class="q9dknlojm"/><path class="hm0k6vjes"/><path class="jkzz9xjfs"/><path class="w1wsb1_gf"/><path class="dmf-ucc8f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:stroke-line-cap-butt-duotone"} {...others} />);
}

export default Component;
