import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/r/rki3d0u8r.css';
import '../../css/s/sq_wbkqmk.css';
import '../../css/e/epoi6ccko.css';
import '../../css/l/lfvkmfb0s.css';
import '../../css/h/h4bdh8l6p.css';
import '../../css/r/r-zgyfbjq.css';
import '../../css/d/dma435b8p.css';
import '../../css/z/zofmvn0uy.css';
import '../../css/r/rudy84eut.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="rki3d0u8r"/><path class="sq_wbkqmk"/><path class="epoi6ccko"/><path class="lfvkmfb0s"/><path class="h4bdh8l6p"/><path class="r-zgyfbjq"/><path class="dma435b8p"/><path class="zofmvn0uy"/><path class="rudy84eut"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:calendar-fold"} {...others} />);
}

export default Component;
