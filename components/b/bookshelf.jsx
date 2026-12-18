import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/j70askbbw.css';
import '../../css/w/weddopsmh.css';
import '../../css/h/hiq_q4b5k.css';
import '../../css/p/pxhctubse.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="j70askbbw"/><path class="weddopsmh"/><path class="hiq_q4b5k"/><path class="pxhctubse"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bookshelf"} {...others} />);
}

export default Component;
