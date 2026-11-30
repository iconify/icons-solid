import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/c1fx370qu.css';
import '../../css/n/nk2j5jygn.css';
import '../../css/v/vq-gugr8z.css';
import '../../css/h/h8uskbeph.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="c1fx370qu"/><path class="nk2j5jygn"/><path class="vq-gugr8z"/><path class="h8uskbeph"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:luggage"} {...others} />);
}

export default Component;
