import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ep6h7o-it.css';
import '../../css/w/w32e81ken.css';
import '../../css/n/ndx7c2baw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ep6h7o-it"/><path class="w32e81ken"/><path class="ndx7c2baw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ankr-ankr-bulk"} {...others} />);
}

export default Component;
