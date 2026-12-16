import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/y/y1es6r20p.css';
import '../../css/c/cstfvje5m.css';
import '../../css/o/o7-ag87sb.css';
import '../../css/t/t4tlsl16h.css';
import '../../css/t/titk1e5bq.css';
import '../../css/q/qennxz9ny.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="wm-deco y1es6r20p"/><path class="cstfvje5m wm-deco"/><path class="o7-ag87sb wm-deco"/><path class="t4tlsl16h wm-k"/><path class="titk1e5bq wm-a"/><path class="qennxz9ny wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:map-pinned-blueprint"} {...others} />);
}

export default Component;
