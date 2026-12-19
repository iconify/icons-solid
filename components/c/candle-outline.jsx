import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gx1vp_bpp.css';
import '../../css/c/cjorxdb1q.css';
import '../../css/c/ctichdcsv.css';
import '../../css/i/ijzwjqb7v.css';
import '../../css/j/jle7---sk.css';
import '../../css/o/ou21adcbo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="gx1vp_bpp"/><path class="cjorxdb1q"/><path class="ctichdcsv"/><path class="ijzwjqb7v"/><path class="jle7---sk"/><path class="ou21adcbo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:candle-outline"} {...others} />);
}

export default Component;
