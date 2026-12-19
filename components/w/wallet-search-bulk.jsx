import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cnuovxbxi.css';
import '../../css/y/yag5f2ujw.css';
import '../../css/n/nlfqqub6j.css';
import '../../css/r/r_hpht-ag.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="cnuovxbxi"/><path class="yag5f2ujw"/><path class="nlfqqub6j"/><path class="r_hpht-ag"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-search-bulk"} {...others} />);
}

export default Component;
