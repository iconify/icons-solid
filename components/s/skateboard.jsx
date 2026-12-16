import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/omua19bel.css';
import '../../css/r/rthyj2b4d.css';
import '../../css/v/vdrgimzze.css';
import '../../css/u/u4w8y1h2v.css';
import '../../css/c/cdk_z1bbu.css';
import '../../css/q/qp0dulbgw.css';
import '../../css/a/ann650v9j.css';
import '../../css/i/izvfu3htb.css';
import '../../css/r/r30ehubes.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="omua19bel wm-shadow"/><path class="rthyj2b4d wm-k"/><path class="vdrgimzze wm-k"/><path class="u4w8y1h2v wm-k"/><path class="cdk_z1bbu wm-a"/><path class="qp0dulbgw wm-a"/><path class="ann650v9j wm-a"/><path class="izvfu3htb wm-a"/><path class="r30ehubes wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:skateboard"} {...others} />);
}

export default Component;
