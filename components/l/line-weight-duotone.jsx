import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y8ri4sb-b.css';
import '../../css/u/u7hs2nt4g.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="y8ri4sb-b"/><path class="u7hs2nt4g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:line-weight-duotone"} {...others} />);
}

export default Component;
