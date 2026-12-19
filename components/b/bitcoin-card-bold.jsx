import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bepc3flsv.css';
import '../../css/i/i0z-kttsq.css';
import '../../css/g/gpt0dlb2l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="bepc3flsv"/><path class="i0z-kttsq"/><path class="gpt0dlb2l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bitcoin-card-bold"} {...others} />);
}

export default Component;
