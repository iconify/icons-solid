import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nfhsd6bsl.css';
import '../../css/r/r3af1abja.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="nfhsd6bsl"/><path class="r3af1abja"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:signature"} {...others} />);
}

export default Component;
