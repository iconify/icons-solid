import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/q/qypexmbyv.css';
import '../../css/n/nz845-bfo.css';
import '../../css/m/mramiss7a.css';
import '../../css/p/pse8hpf-c.css';
import '../../css/u/u2y8rccyd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="qypexmbyv"/><path class="nz845-bfo"/><path class="mramiss7a"/><path class="pse8hpf-c"/><path class="u2y8rccyd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:map-twotone"} {...others} />);
}

export default Component;
