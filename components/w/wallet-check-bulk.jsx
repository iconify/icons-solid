import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dmz5b9sja.css';
import '../../css/c/cnuovxbxi.css';
import '../../css/o/oq4p7byjy.css';
import '../../css/n/nlfqqub6j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="dmz5b9sja"/><path class="cnuovxbxi"/><path class="oq4p7byjy"/><path class="nlfqqub6j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-check-bulk"} {...others} />);
}

export default Component;
