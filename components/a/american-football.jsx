import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hw2011bgt.css';
import '../../css/s/so0lvh8bd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="hw2011bgt"/><path class="so0lvh8bd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:american-football"} {...others} />);
}

export default Component;
