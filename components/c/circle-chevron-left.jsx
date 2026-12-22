import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/s/seimx55im.css';
import '../../css/a/asrbn1ldg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="seimx55im"/><path transform="matrix(.52 0 0 .52 5.76 5.76)" class="asrbn1ldg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:circle-chevron-left"} {...others} />);
}

export default Component;
