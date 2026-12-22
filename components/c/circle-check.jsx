import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dlkt7j5jj.css';
import '../../css/x/x0big726z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="dlkt7j5jj"/><path class="x0big726z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:circle-check"} {...others} />);
}

export default Component;
