import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jaaw9yb7c.css';
import '../../css/m/mek52ciev.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="jaaw9yb7c"/><path class="mek52ciev"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:squares-exclude"} {...others} />);
}

export default Component;
