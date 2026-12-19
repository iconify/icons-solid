import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e6-g3fbki.css';
import '../../css/i/i125ewlen.css';
import '../../css/l/lonia86hj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="e6-g3fbki"/><path class="i125ewlen"/><path class="lonia86hj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:speaker-bulk"} {...others} />);
}

export default Component;
