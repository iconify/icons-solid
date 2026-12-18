import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/ltzdpxlmg.css';
import '../../css/g/gc4rufbpa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ltzdpxlmg"/><path class="gc4rufbpa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:snowflake"} {...others} />);
}

export default Component;
