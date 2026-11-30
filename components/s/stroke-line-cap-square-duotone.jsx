import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wnrx7ybaq.css';
import '../../css/p/pnjwrkbzl.css';
import '../../css/p/pl1dh3buf.css';
import '../../css/k/k201meycl.css';
import '../../css/v/v432c8b-c.css';
import '../../css/h/hm0k6vjes.css';
import '../../css/j/jkzz9xjfs.css';
import '../../css/d/dmf-ucc8f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wnrx7ybaq"/><path class="pnjwrkbzl"/><path class="pl1dh3buf"/><path class="k201meycl"/><path class="v432c8b-c"/><path class="hm0k6vjes"/><path class="jkzz9xjfs"/><path class="dmf-ucc8f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:stroke-line-cap-square-duotone"} {...others} />);
}

export default Component;
