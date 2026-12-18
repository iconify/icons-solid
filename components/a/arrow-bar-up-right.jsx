import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c5i_l2bjn.css';
import '../../css/d/dlo4rvbgk.css';
import '../../css/x/x55tbkbya.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c5i_l2bjn"/><path class="dlo4rvbgk"/><path class="x55tbkbya"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:arrow-bar-up-right"} {...others} />);
}

export default Component;
