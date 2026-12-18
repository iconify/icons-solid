import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/inv8qh2ak.css';
import '../../css/e/eijlx6k-f.css';
import '../../css/i/iu3-2_d0z.css';
import '../../css/h/he2-qtsde.css';
import '../../css/o/ojowfghca.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="inv8qh2ak"/><path class="eijlx6k-f"/><path class="iu3-2_d0z"/><path class="he2-qtsde"/><path class="ojowfghca"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:scooter"} {...others} />);
}

export default Component;
