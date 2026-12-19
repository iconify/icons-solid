import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jofl22bsk.css';
import '../../css/i/ii3-mmbqw.css';
import '../../css/u/u0y0mnbry.css';
import '../../css/j/jud_pkbyg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="jofl22bsk"/><path class="ii3-mmbqw"/><path class="u0y0mnbry"/><path class="jud_pkbyg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:search-status-bulk"} {...others} />);
}

export default Component;
