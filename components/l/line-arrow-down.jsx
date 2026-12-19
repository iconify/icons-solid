import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/f/fz24rgb_m.css';
import '../../css/k/ko0y3wbuy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="fz24rgb_m"/><path class="ko0y3wbuy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:line-arrow-down"} {...others} />);
}

export default Component;
