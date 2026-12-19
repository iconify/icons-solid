import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o_jj_nb7h.css';
import '../../css/r/rtajrtb_b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="o_jj_nb7h"/><path class="rtajrtb_b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:row-vertical-twotone"} {...others} />);
}

export default Component;
