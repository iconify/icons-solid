import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nllu60b9v.css';
import '../../css/v/vchdbee2q.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/r/rozi9cc9z.css';
import '../../css/v/vyvb9qbtm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="nllu60b9v"/><path class="vchdbee2q"/><path class="sxs-rfblv"/><path class="rozi9cc9z"/><path class="vyvb9qbtm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:flag-off-duotone"} {...others} />);
}

export default Component;
