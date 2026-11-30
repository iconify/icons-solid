import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hw_sn9wmj.css';
import '../../css/p/p-n29vbdi.css';
import '../../css/w/wm01vlbys.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="hw_sn9wmj"/><path class="p-n29vbdi"/><path class="wm01vlbys"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:separator-horizontal"} {...others} />);
}

export default Component;
