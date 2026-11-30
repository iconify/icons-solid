import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fokaiccrt.css';
import '../../css/x/xnsvfbbzp.css';
import '../../css/f/f9dpzdwrg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="fokaiccrt"/><path class="xnsvfbbzp"/><path class="f9dpzdwrg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:folder-down"} {...others} />);
}

export default Component;
