import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/g89whdytj.css';
import '../../css/n/nluk47bta.css';
import '../../css/u/uta0uxb4j.css';
import '../../css/w/wzbxrmbcn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="g89whdytj"/><path class="nluk47bta"/><path class="uta0uxb4j"/><path class="wzbxrmbcn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:git-branch"} {...others} />);
}

export default Component;
