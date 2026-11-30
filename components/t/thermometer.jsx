import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fiq9hxbmk.css';
import '../../css/x/x60auxbqb.css';
import '../../css/q/qg4w420ma.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="fiq9hxbmk"/><path class="x60auxbqb"/><path class="qg4w420ma"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:thermometer"} {...others} />);
}

export default Component;
