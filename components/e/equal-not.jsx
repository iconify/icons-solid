import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/enkhqobha.css';
import '../../css/l/l90vembir.css';
import '../../css/s/ss7s8tiqm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="enkhqobha"/><path class="l90vembir"/><path class="ss7s8tiqm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:equal-not"} {...others} />);
}

export default Component;
