import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zb3bcr1qu.css';
import '../../css/v/vqhyqkgww.css';
import '../../css/z/zqgt4kbfv.css';
import '../../css/s/sbfobi48w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="zb3bcr1qu"/><path class="vqhyqkgww"/><path class="zqgt4kbfv"/><path class="sbfobi48w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:airdrop-outline"} {...others} />);
}

export default Component;
