import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/q769e_n4o.css';
import '../../css/c/c3qa5ubae.css';
import '../../css/h/hxfudobvl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="q769e_n4o"/><path class="c3qa5ubae"/><path class="hxfudobvl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:shield-lock"} {...others} />);
}

export default Component;
