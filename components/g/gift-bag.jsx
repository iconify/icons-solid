import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/etspeac7a.css';
import '../../css/r/rr-rg2m7r.css';
import '../../css/d/dj60qxbop.css';
import '../../css/m/mvxi0cuic.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="etspeac7a"/><path class="rr-rg2m7r"/><path class="dj60qxbop"/><path class="mvxi0cuic"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:gift-bag"} {...others} />);
}

export default Component;
