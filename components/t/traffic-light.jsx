import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v5-v_jb_j.css';
import '../../css/r/rp3p2ub1w.css';
import '../../css/l/le2izp4yr.css';
import '../../css/e/exweenbus.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="v5-v_jb_j"/><path class="rp3p2ub1w"/><path class="le2izp4yr"/><path class="exweenbus"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:traffic-light"} {...others} />);
}

export default Component;
