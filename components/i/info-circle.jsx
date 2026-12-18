import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/k/kauca5beq.css';
import '../../css/c/ce71m_l8y.css';
import '../../css/a/aea1j2vnj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="kauca5beq"/><path class="ce71m_l8y"/><path class="aea1j2vnj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:info-circle"} {...others} />);
}

export default Component;
