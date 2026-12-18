import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zru7fxb3x.css';
import '../../css/w/weddopsmh.css';
import '../../css/i/i_z7ejbts.css';
import '../../css/l/lpxoeuygj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="zru7fxb3x"/><path class="weddopsmh"/><path class="i_z7ejbts"/><path class="lpxoeuygj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:train-track"} {...others} />);
}

export default Component;
