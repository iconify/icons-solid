import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/iuhne5bpu.css';
import '../../css/t/tvc2mtbjo.css';
import '../../css/p/pqbugjykb.css';
import '../../css/f/f2aub5bxt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="iuhne5bpu"/><path class="tvc2mtbjo"/><path class="pqbugjykb"/><path class="f2aub5bxt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:faucet"} {...others} />);
}

export default Component;
