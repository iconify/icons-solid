import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hrk15vdcf.css';
import '../../css/m/m-9n48xen.css';
import '../../css/k/kw-7gybgs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="hrk15vdcf"/><path class="m-9n48xen"/><path class="kw-7gybgs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:link-2"} {...others} />);
}

export default Component;
