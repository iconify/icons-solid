import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i_rr9c7ks.css';
import '../../css/s/sg5n1bqov.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="i_rr9c7ks"/><path class="sg5n1bqov"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:funnel-plus-duotone"} {...others} />);
}

export default Component;
