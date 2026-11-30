import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zazra-ber.css';
import '../../css/q/qjji8l0gi.css';
import '../../css/s/se9zr0hof.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="zazra-ber"/><path class="qjji8l0gi"/><path class="se9zr0hof"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:desk-lamp"} {...others} />);
}

export default Component;
