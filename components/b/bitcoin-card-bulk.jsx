import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x--qfw79m.css';
import '../../css/m/mm7ai8b8i.css';
import '../../css/w/w5gs0zxip.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="x--qfw79m"/><path class="mm7ai8b8i"/><path class="w5gs0zxip"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bitcoin-card-bulk"} {...others} />);
}

export default Component;
