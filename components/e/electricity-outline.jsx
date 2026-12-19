import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mfcxnsbov.css';
import '../../css/z/z_7u2rf5n.css';
import '../../css/m/mwzosk6kx.css';
import '../../css/s/ssnby0y4y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="mfcxnsbov"/><path class="z_7u2rf5n"/><path class="mwzosk6kx"/><path class="ssnby0y4y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:electricity-outline"} {...others} />);
}

export default Component;
