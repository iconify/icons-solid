import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/z1t05pbjk.css';
import '../../css/f/fc0-pc8rg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="z1t05pbjk"/><path class="fc0-pc8rg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:skateboard"} {...others} />);
}

export default Component;
