import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vsodfwwip.css';
import '../../css/a/am3ju2bji.css';
import '../../css/z/zvuwq8dgw.css';
import '../../css/x/xt7rz4b6e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="vsodfwwip"/><path class="am3ju2bji"/><path class="zvuwq8dgw"/><path class="xt7rz4b6e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:perfume"} {...others} />);
}

export default Component;
