import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hbc1j8nss.css';
import '../../css/r/rd4klzbgl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="hbc1j8nss"/><path class="rd4klzbgl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:external-link-circle"} {...others} />);
}

export default Component;
