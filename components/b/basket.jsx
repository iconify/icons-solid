import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bxta66v4n.css';
import '../../css/g/g9onon9di.css';
import '../../css/i/iodxe5btf.css';
import '../../css/w/whl4dtb6n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="bxta66v4n"/><path class="g9onon9di"/><path class="iodxe5btf"/><path class="whl4dtb6n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:basket"} {...others} />);
}

export default Component;
