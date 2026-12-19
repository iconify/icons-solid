import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v3c5deb_s.css';
import '../../css/e/e_7-2bcjn.css';
import '../../css/m/mc85urbad.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="v3c5deb_s"/><path class="e_7-2bcjn"/><path class="mc85urbad"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:database-bulk"} {...others} />);
}

export default Component;
