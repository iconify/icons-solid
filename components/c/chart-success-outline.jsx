import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qf5mjib5k.css';
import '../../css/l/lx2lhmxot.css';
import '../../css/z/z111jibvm.css';
import '../../css/m/mh12c0r9k.css';
import '../../css/n/nrlzwbbeb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="qf5mjib5k"/><path class="qf5mjib5k"/><path class="lx2lhmxot"/><path class="z111jibvm"/><path class="qf5mjib5k"/><path class="mh12c0r9k"/><path class="nrlzwbbeb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:chart-success-outline"} {...others} />);
}

export default Component;
