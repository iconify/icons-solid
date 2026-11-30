import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/r5xshmk3d.css';
import '../../css/b/baji9pdkw.css';
import '../../css/i/iegcnjb3p.css';
import '../../css/p/pk1ekjvnl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="r5xshmk3d"/><path class="baji9pdkw"/><path class="r5xshmk3d"/><path class="baji9pdkw"/><path class="iegcnjb3p"/><path class="pk1ekjvnl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:align-horizontal-distribute-end-duotone"} {...others} />);
}

export default Component;
