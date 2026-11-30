import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zkopc2b9x.css';
import '../../css/j/j7pdfjstf.css';
import '../../css/v/v67vqg6il.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path transform="translate(-.664 -.664)scale(1.083)" class="zkopc2b9x"/><path transform="translate(-.664 -.664)scale(1.083)" class="j7pdfjstf"/><path transform="translate(-.664 -.664)scale(1.083)" class="v67vqg6il"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:spray-can"} {...others} />);
}

export default Component;
