import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/smwc-1b3e.css';
import '../../css/h/h8js1jbqv.css';
import '../../css/z/zmvae2jib.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="smwc-1b3e"/><path class="h8js1jbqv"/><path class="zmvae2jib"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:folder-open-outline"} {...others} />);
}

export default Component;
