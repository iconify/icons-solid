import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/scxfnsbbp.css';
import '../../css/v/vut_zbipe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="scxfnsbbp"/><path class="vut_zbipe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:street-lamp"} {...others} />);
}

export default Component;
