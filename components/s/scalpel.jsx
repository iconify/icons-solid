import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hyvnlybsc.css';
import '../../css/z/z9klg6btu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="hyvnlybsc"/><path class="z9klg6btu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:scalpel"} {...others} />);
}

export default Component;
