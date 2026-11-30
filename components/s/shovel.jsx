import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a1edybchg.css';
import '../../css/f/f0a5vrb4b.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path transform="translate(-.664 -.664)scale(1.083)" class="a1edybchg"/><path transform="translate(-.664 -.664)scale(1.083)" class="f0a5vrb4b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:shovel"} {...others} />);
}

export default Component;
