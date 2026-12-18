import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pqh0_cchy.css';
import '../../css/a/ajsvulbol.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="pqh0_cchy"/><path class="ajsvulbol"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:megaphone"} {...others} />);
}

export default Component;
