import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/prz24uk6j.css';
import '../../css/h/hbf1txp5k.css';
import '../../css/x/xxq9kxbeg.css';
import '../../css/u/uif9bixlc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="prz24uk6j"/><path class="hbf1txp5k"/><path class="xxq9kxbeg"/><path class="uif9bixlc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:empty-wallet-add-bold"} {...others} />);
}

export default Component;
