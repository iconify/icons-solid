import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u_7widbko.css';
import '../../css/m/m3n3lpn2f.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="u_7widbko"/><path class="m3n3lpn2f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:alarm-slash-duotone"} {...others} />);
}

export default Component;
