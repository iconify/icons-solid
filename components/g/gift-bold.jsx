import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wg6g3kgqq.css';
import '../../css/c/c5mf0sgjz.css';
import '../../css/u/uj5lfdi4h.css';
import '../../css/l/lehmr8fmk.css';
import '../../css/u/uy6osfsit.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="wg6g3kgqq"/><path class="c5mf0sgjz"/><path class="uj5lfdi4h"/><path class="lehmr8fmk"/><path class="uy6osfsit"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gift-bold"} {...others} />);
}

export default Component;
