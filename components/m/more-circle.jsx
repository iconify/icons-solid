import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/k/kauca5beq.css';
import '../../css/r/reb-b7b5v.css';
import '../../css/b/bpfzoc5kx.css';
import '../../css/a/aer5te23u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="kauca5beq"/><path class="reb-b7b5v"/><path class="bpfzoc5kx"/><path class="aer5te23u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:more-circle"} {...others} />);
}

export default Component;
