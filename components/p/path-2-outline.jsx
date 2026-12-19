import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qhds22xbk.css';
import '../../css/b/bkfgnsz3z.css';
import '../../css/u/un866xbpc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="qhds22xbk"/><path class="bkfgnsz3z"/><path class="un866xbpc"/><path class="qhds22xbk"/><path class="bkfgnsz3z"/><path class="un866xbpc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:path-2-outline"} {...others} />);
}

export default Component;
