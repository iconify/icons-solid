import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rxhol8cfk.css';
import '../../css/a/awk808b0u.css';
import '../../css/c/ch4pqrb5k.css';
import '../../css/f/fpe_5yb7p.css';
import '../../css/u/u17kfkbst.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="rxhol8cfk"/><path class="awk808b0u"/><path class="ch4pqrb5k"/><path class="fpe_5yb7p"/><path class="u17kfkbst"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gemini-bulk"} {...others} />);
}

export default Component;
