import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/o2p-ip0bz.css';
import '../../css/q/qhce-gbgf.css';
import '../../css/s/st7s689ly.css';
import '../../css/y/ymte_ubec.css';
import '../../css/r/rsupv3bbz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="o2p-ip0bz"/><path class="qhce-gbgf"/><path class="st7s689ly"/><path class="ymte_ubec"/><path class="rsupv3bbz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gift-outline"} {...others} />);
}

export default Component;
