import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lxyc36bvn.css';
import '../../css/i/ijgoqwvgd.css';
import '../../css/j/jr9y43tla.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="lxyc36bvn"/><path class="ijgoqwvgd"/><path class="jr9y43tla"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:presention-chart-bold"} {...others} />);
}

export default Component;
