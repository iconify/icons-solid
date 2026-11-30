import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s-aexh-bw.css';
import '../../css/c/cya2h9bxi.css';
import '../../css/t/tyz_nibdy.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/r/rnclsfs6q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="s-aexh-bw"/><path class="cya2h9bxi"/><path class="tyz_nibdy"/><path class="sxs-rfblv"/><path class="rnclsfs6q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:bell-off-duotone"} {...others} />);
}

export default Component;
