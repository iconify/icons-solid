import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e7i2wgfga.css';
import '../../css/g/g0vhqbc9v.css';
import '../../css/f/fw3nxqbgq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="e7i2wgfga"/><path class="g0vhqbc9v"/><path class="fw3nxqbgq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:refresh-bulk"} {...others} />);
}

export default Component;
