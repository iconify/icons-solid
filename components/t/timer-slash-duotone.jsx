import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fd4uwg1ds.css';
import '../../css/g/gf_2sumgx.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="fd4uwg1ds"/><path class="gf_2sumgx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:timer-slash-duotone"} {...others} />);
}

export default Component;
