import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/ng48t0lhy.css';
import '../../css/k/kapatj5aj.css';
import '../../css/i/ifj1vr2bh.css';
import '../../css/y/y_hepbcza.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ng48t0lhy"/><path class="kapatj5aj"/><path class="ifj1vr2bh"/><path class="y_hepbcza"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:history"} {...others} />);
}

export default Component;
