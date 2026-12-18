import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n9gbf2b5f.css';
import '../../css/d/d7l0_bcbz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="n9gbf2b5f"/><path class="d7l0_bcbz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:currency-won"} {...others} />);
}

export default Component;
