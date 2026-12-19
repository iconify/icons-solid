import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jofl22bsk.css';
import '../../css/i/ie9b6qz7s.css';
import '../../css/j/jud_pkbyg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="jofl22bsk"/><path class="ie9b6qz7s"/><path class="jud_pkbyg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:search-favorite-bulk"} {...others} />);
}

export default Component;
