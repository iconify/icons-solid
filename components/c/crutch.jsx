import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/ov598-bzn.css';
import '../../css/l/lxe8quefz.css';
import '../../css/a/ahli3s52h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ov598-bzn"/><path class="lxe8quefz"/><path class="ahli3s52h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:crutch"} {...others} />);
}

export default Component;
