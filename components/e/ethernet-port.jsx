import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r877v19hb.css';
import '../../css/f/f_eo4cbpw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="r877v19hb"/><path class="f_eo4cbpw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:ethernet-port"} {...others} />);
}

export default Component;
