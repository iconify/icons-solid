import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tho282b0a.css';
import '../../css/t/t9slx3bfi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="tho282b0a"/><path class="t9slx3bfi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:ungroup"} {...others} />);
}

export default Component;
