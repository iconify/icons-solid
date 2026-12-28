import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fd74x9zjf.css';
import '../../css/l/ldgcfsb0b.css';
import '../../css/f/f-6kkjbtw.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="fd74x9zjf"/><path class="ldgcfsb0b"/><path class="f-6kkjbtw"/><path class="fvd6inbjc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:film-ai"} {...others} />);
}

export default Component;
