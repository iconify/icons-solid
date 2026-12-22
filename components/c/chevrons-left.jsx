import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/c80pn0b9k.css';
import '../../css/r/r5xr_6bkc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="c80pn0b9k"/><path class="r5xr_6bkc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chevrons-left"} {...others} />);
}

export default Component;
