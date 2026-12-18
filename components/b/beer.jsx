import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/utn3rlavp.css';
import '../../css/w/w4-6m4bzx.css';
import '../../css/v/v5045sb6p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="utn3rlavp"/><path class="w4-6m4bzx"/><path class="v5045sb6p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:beer"} {...others} />);
}

export default Component;
