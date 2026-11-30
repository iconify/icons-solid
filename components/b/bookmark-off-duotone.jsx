import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cpy-b-baf.css';
import '../../css/e/eft8z1b5u.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/r/rnh7ambao.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="cpy-b-baf"/><path class="eft8z1b5u"/><path class="sxs-rfblv"/><path class="rnh7ambao"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:bookmark-off-duotone"} {...others} />);
}

export default Component;
