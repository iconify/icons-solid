import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/urdtk_qqh.css';
import '../../css/e/ew8lc9fxa.css';
import '../../css/f/fpad0ccyb.css';
import '../../css/n/ngd8blbkj.css';
import '../../css/x/xgrfb-bqu.css';
import '../../css/p/p7oh19n1k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="urdtk_qqh"/><path class="ew8lc9fxa"/><path class="fpad0ccyb"/><path class="ngd8blbkj"/><path class="xgrfb-bqu"/><path class="p7oh19n1k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:trash-2-duotone"} {...others} />);
}

export default Component;
