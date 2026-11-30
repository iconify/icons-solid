import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dkolhb0kq.css';
import '../../css/w/wg-xf6mvs.css';
import '../../css/j/j2sehxbhd.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="dkolhb0kq"/><path class="wg-xf6mvs"/><path class="j2sehxbhd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:cloud-fog"} {...others} />);
}

export default Component;
