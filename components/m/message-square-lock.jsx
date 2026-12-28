import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uff6g6btj.css';
import '../../css/q/q7edpx2ni.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="uff6g6btj"/><path class="q7edpx2ni"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:message-square-lock"} {...others} />);
}

export default Component;
