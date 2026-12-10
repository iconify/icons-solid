import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r-ncyu6te.css';
import '../../css/d/dg067cp8x.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="r-ncyu6te"/><path class="dg067cp8x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:database-check-duotone"} {...others} />);
}

export default Component;
