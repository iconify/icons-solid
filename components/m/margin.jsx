import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/it2ieqbka.css';
import '../../css/a/aokm6ybmu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="it2ieqbka"/><path class="aokm6ybmu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:margin"} {...others} />);
}

export default Component;
