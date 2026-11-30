import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qu6zts1mf.css';
import '../../css/o/onfs3vbro.css';
import '../../css/z/zk85zfrxx.css';
import '../../css/t/teh101yrp.css';
import '../../css/n/nqfeahbcf.css';
import '../../css/u/uy4j0qbsj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qu6zts1mf"/><path class="onfs3vbro"/><path class="zk85zfrxx"/><path class="teh101yrp"/><path class="nqfeahbcf"/><path class="uy4j0qbsj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:fish-off-duotone"} {...others} />);
}

export default Component;
