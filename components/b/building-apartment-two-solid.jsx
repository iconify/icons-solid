import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mwb_u4bfd.css';
import '../../css/x/xwxc-7vwv.css';
import '../../css/k/k3zs7gbfb.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="mwb_u4bfd"/><path class="xwxc-7vwv"/><path clip-rule="evenodd" class="k3zs7gbfb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:building-apartment-two-solid"} {...others} />);
}

export default Component;
