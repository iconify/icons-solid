import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dlkt7j5jj.css';
import '../../css/v/vtljtablb.css';
import '../../css/n/n8np2jvur.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="dlkt7j5jj"/><path class="vtljtablb"/><path class="n8np2jvur"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:clock"} {...others} />);
}

export default Component;
