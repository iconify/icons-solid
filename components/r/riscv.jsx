import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vf-y34ueg.css';
import '../../css/q/qlty2hjpv.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="vf-y34ueg"/><path class="qlty2hjpv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:riscv"} {...others} />);
}

export default Component;
