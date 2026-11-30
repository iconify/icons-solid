import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vxxpgeb_z.css';
import '../../css/s/sdlmug5mp.css';
import '../../css/z/zzeselbiu.css';
import '../../css/e/edazwvbpd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="vxxpgeb_z"/><path class="sdlmug5mp"/><path class="zzeselbiu"/><path class="edazwvbpd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:gift"} {...others} />);
}

export default Component;
