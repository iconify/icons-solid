import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/s/seimx55im.css';
import '../../css/w/wnvk7ac4l.css';
import '../../css/u/uf3pvjbjj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="seimx55im"/><path transform="matrix(.56 0 0 .56 5.28 5.28)" class="wnvk7ac4l"/><path transform="matrix(.56 0 0 .56 5.28 5.28)" class="uf3pvjbjj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:circle-yuan"} {...others} />);
}

export default Component;
