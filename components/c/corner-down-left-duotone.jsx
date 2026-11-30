import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zcgxi4j1g.css';
import '../../css/m/m2ztktlmf.css';
import '../../css/v/vd60ycbwv.css';
import '../../css/z/z8hv67bxd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="zcgxi4j1g"/><path class="m2ztktlmf"/><path class="vd60ycbwv"/><path class="z8hv67bxd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:corner-down-left-duotone"} {...others} />);
}

export default Component;
