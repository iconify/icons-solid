import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nv9qcacyl.css';
import '../../css/u/u-bp7mb3x.css';
import '../../css/s/su6r31bkw.css';
import '../../css/z/zidrdob2g.css';
import '../../css/i/ixyo2d5ny.css';
import '../../css/u/u6_0tpbxv.css';

const viewBox = {"width":512,"height":512};
const content = `<g class="nv9qcacyl"><path class="u-bp7mb3x"/><path class="su6r31bkw"/><path class="zidrdob2g"/><path class="ixyo2d5ny"/><path class="u6_0tpbxv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:gm-1x1"} {...others} />);
}

export default Component;
