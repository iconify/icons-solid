import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zxb4seb0c.css';
import '../../css/p/pm_5d5xwl.css';
import '../../css/k/kikfdab-o.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path transform="translate(-.664 -.664)scale(1.083)" class="zxb4seb0c"/><path transform="translate(-.664 -.664)scale(1.083)" class="pm_5d5xwl"/><path transform="translate(-.664 -.664)scale(1.083)" class="kikfdab-o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:siren"} {...others} />);
}

export default Component;
