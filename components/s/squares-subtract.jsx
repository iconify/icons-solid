import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/i98a2lbao.css';
import '../../css/x/xx5y-mbae.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="i98a2lbao"/><path class="xx5y-mbae"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:squares-subtract"} {...others} />);
}

export default Component;
