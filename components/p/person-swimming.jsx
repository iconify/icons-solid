import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dvbin_biv.css';
import '../../css/v/v8u-pacgw.css';
import '../../css/h/h9kbdz3_r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="dvbin_biv"/><path class="v8u-pacgw"/><circle class="h9kbdz3_r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide:person-swimming"} {...others} />);
}

export default Component;
