import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ys6zblbxk.css';
import '../../css/h/hc6xxwbkv.css';
import '../../css/h/h3ji5wmxo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ys6zblbxk"/><path class="hc6xxwbkv"/><path class="h3ji5wmxo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:utensils"} {...others} />);
}

export default Component;
