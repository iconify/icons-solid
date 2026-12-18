import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/ls5ei8bmg.css';
import '../../css/r/rlnag3hmo.css';
import '../../css/a/abk596hcn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ls5ei8bmg"/><path class="rlnag3hmo"/><path class="abk596hcn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:garage"} {...others} />);
}

export default Component;
