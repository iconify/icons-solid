import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hijpb5cod.css';
import '../../css/j/jmy99lb5y.css';
import '../../css/b/bxr2h2bnz.css';
import '../../css/m/mm2k92jdj.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="hijpb5cod"/><path class="jmy99lb5y"/><path class="bxr2h2bnz"/><path class="mm2k92jdj"/><path class="fvd6inbjc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:gift-ai"} {...others} />);
}

export default Component;
