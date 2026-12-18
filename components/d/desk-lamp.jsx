import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/i--fpj3jz.css';
import '../../css/c/cd6n7obgt.css';
import '../../css/d/d9jm4geeb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="i--fpj3jz"/><path class="cd6n7obgt"/><path class="d9jm4geeb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:desk-lamp"} {...others} />);
}

export default Component;
