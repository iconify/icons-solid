import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yc4oefbxk.css';
import '../../css/p/pa2m4-noz.css';
import '../../css/g/gkenfsb2v.css';
import '../../css/q/qd_wuxbbd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="yc4oefbxk"/><path class="pa2m4-noz"/><path class="gkenfsb2v"/><path class="qd_wuxbbd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:airdrop-bold"} {...others} />);
}

export default Component;
