import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/syyncb8db.css';
import '../../css/a/aii0l8m5l.css';
import '../../css/r/r2rj7jbra.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="syyncb8db"/><path class="aii0l8m5l"/><path class="r2rj7jbra"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:soap"} {...others} />);
}

export default Component;
