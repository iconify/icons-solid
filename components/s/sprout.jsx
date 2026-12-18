import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/i-yfdbb2f.css';
import '../../css/p/prtgp0bix.css';
import '../../css/f/ffjm1wbyb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="i-yfdbb2f"/><path class="prtgp0bix"/><path class="ffjm1wbyb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:sprout"} {...others} />);
}

export default Component;
