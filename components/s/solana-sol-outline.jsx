import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/aet12xdtu.css';
import '../../css/m/mmj4wwbbw.css';
import '../../css/v/v2m-5cbfm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="aet12xdtu"/><path class="mmj4wwbbw"/><path class="v2m-5cbfm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:solana-sol-outline"} {...others} />);
}

export default Component;
