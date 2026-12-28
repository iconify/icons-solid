import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wn6rcob2m.css';
import '../../css/c/cy63ykpbj.css';
import '../../css/c/cavbkaccq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="wn6rcob2m"/><path class="cy63ykpbj"/><path class="cavbkaccq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:binoculars"} {...others} />);
}

export default Component;
