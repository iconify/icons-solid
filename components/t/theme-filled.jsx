import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mle56b92n.css';
import '../../css/p/p5_6ys37r.css';
import '../../css/l/lnnaaibla.css';
import '../../css/c/cgeuvabrs.css';
import '../../css/m/mrsltebjz.css';
import '../../css/a/az7ulrbzd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="mle56b92n"/><path class="p5_6ys37r"/><path class="lnnaaibla"/><path class="cgeuvabrs"/><path class="mrsltebjz"/><path class="az7ulrbzd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:theme-filled"} {...others} />);
}

export default Component;
