import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/e/ejjjythxd.css';
import '../../css/u/uq5n11bgb.css';
import '../../css/n/nctgrjb7x.css';
import '../../css/g/gh5-cvapx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="ejjjythxd"/><path class="uq5n11bgb"/><path class="nctgrjb7x"/><path class="gh5-cvapx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:video-play-outline"} {...others} />);
}

export default Component;
