import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nl97mc0ud.css';
import '../../css/r/rziiy_uhp.css';
import '../../css/n/nbcanpqmy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="nl97mc0ud"/><path class="rziiy_uhp"/><path class="nbcanpqmy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:rocket-ai"} {...others} />);
}

export default Component;
