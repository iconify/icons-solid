import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mpl46bcjr.css';
import '../../css/i/iphwh6h1s.css';
import '../../css/n/n5k6rnmnw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="mpl46bcjr"/><path class="iphwh6h1s"/><path class="n5k6rnmnw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:more-horizontal"} {...others} />);
}

export default Component;
