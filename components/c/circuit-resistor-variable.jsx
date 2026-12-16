import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/b6m4n-aut.css';
import '../../css/b/bdrppibsr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="b6m4n-aut"/><path class="bdrppibsr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:circuit-resistor-variable"} {...others} />);
}

export default Component;
