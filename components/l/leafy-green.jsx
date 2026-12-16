import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/j5clvmqqx.css';
import '../../css/n/nuu19qx2k.css';
import '../../css/z/zbznzqb5s.css';
import '../../css/y/y9qf4mbfz.css';
import '../../css/o/otj5dxbyv.css';
import '../../css/g/gww6ribae.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="j5clvmqqx wm-k"/><path class="nuu19qx2k wm-k"/><path class="wm-k zbznzqb5s"/><path class="wm-k y9qf4mbfz"/><path class="otj5dxbyv wm-shine"/><path class="gww6ribae wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:leafy-green"} {...others} />);
}

export default Component;
