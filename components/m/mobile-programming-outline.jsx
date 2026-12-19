import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g2ebbfl0p.css';
import '../../css/a/a8xj5rbio.css';
import '../../css/e/e_943z-ci.css';
import '../../css/s/sc68l2b5l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="g2ebbfl0p"/><path class="a8xj5rbio"/><path class="e_943z-ci"/><path class="sc68l2b5l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mobile-programming-outline"} {...others} />);
}

export default Component;
