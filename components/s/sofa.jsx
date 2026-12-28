import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fpex3siww.css';
import '../../css/p/ptxggobka.css';
import '../../css/h/hkc3bkyiu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="fpex3siww"/><path class="ptxggobka"/><path class="hkc3bkyiu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:sofa"} {...others} />);
}

export default Component;
