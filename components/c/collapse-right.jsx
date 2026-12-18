import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/s/s0nimabca.css';
import '../../css/f/fowo-6w1j.css';
import '../../css/r/rbwncubek.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="s0nimabca"/><path class="fowo-6w1j"/><path class="rbwncubek"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:collapse-right"} {...others} />);
}

export default Component;
