import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zd70eebli.css';
import '../../css/o/o4q0-6bkm.css';
import '../../css/n/nrvvimrle.css';
import '../../css/k/khnik-b3k.css';
import '../../css/w/wpdz8qben.css';
import '../../css/l/l7gfy4baa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="zd70eebli"/><path class="o4q0-6bkm"/><path class="nrvvimrle"/><path class="khnik-b3k"/><path class="wpdz8qben"/><path class="l7gfy4baa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-add-outline"} {...others} />);
}

export default Component;
