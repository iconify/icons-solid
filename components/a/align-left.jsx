import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uqzgrzbdo.css';
import '../../css/d/d0ho55bko.css';
import '../../css/z/zvwj1nbbq.css';
import '../../css/z/zazra-ber.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="uqzgrzbdo"/><path class="d0ho55bko"/><path class="zvwj1nbbq"/><path class="zazra-ber"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:align-left"} {...others} />);
}

export default Component;
