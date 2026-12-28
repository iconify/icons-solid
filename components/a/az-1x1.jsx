import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/f327vk9xr.css';
import '../../css/o/owi3avbwz.css';
import '../../css/d/dxdv_bc-f.css';
import '../../css/z/zgwc_vmuw.css';
import '../../css/u/u-r6ptlxi.css';
import '../../css/b/bk586fbvv.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="f327vk9xr"/><path class="owi3avbwz"/><path class="dxdv_bc-f"/><circle class="zgwc_vmuw"/><circle class="u-r6ptlxi"/><path class="bk586fbvv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:az-1x1"} {...others} />);
}

export default Component;
