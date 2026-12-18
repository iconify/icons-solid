import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lbm48k3hu.css';
import '../../css/c/cy63ykpbj.css';
import '../../css/c/cavbkaccq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="lbm48k3hu"/><path class="cy63ykpbj"/><path class="cavbkaccq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:binoculars"} {...others} />);
}

export default Component;
