import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jm7g4tbqq.css';
import '../../css/i/i4jec-bzk.css';
import '../../css/e/egf5fbbpy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="jm7g4tbqq"/><path class="i4jec-bzk"/><path class="egf5fbbpy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:import-3-outline"} {...others} />);
}

export default Component;
