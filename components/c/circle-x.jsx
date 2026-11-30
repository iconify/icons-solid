import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cu7smv4ue.css';
import '../../css/v/v3iut9t1x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="cu7smv4ue"/><path class="v3iut9t1x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:circle-x"} {...others} />);
}

export default Component;
