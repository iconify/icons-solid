import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ej-tizilo.css';
import '../../css/u/u07rm6b4o.css';
import '../../css/d/d79oyzb2x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ej-tizilo"/><path class="u07rm6b4o"/><circle class="d79oyzb2x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide:person-walking-cane"} {...others} />);
}

export default Component;
