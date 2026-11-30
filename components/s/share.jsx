import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tp0rjx8rw.css';
import '../../css/h/ha4849b9o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="tp0rjx8rw"/><path class="ha4849b9o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:share"} {...others} />);
}

export default Component;
