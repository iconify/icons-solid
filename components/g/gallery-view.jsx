import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ywfa-8bzf.css';
import '../../css/o/oh9s-6bwt.css';
import '../../css/s/ss1zmgf-m.css';
import '../../css/h/hw_sn9wmj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ywfa-8bzf"/><path class="oh9s-6bwt"/><path class="ss1zmgf-m"/><path class="hw_sn9wmj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:gallery-view"} {...others} />);
}

export default Component;
