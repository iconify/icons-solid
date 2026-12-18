import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/ot3_9wrpj.css';
import '../../css/n/n3n0ydboy.css';
import '../../css/e/ehcgcp95j.css';
import '../../css/f/f4e--y-zn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ot3_9wrpj"/><path class="n3n0ydboy"/><path class="ehcgcp95j"/><path class="f4e--y-zn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:align-vertical-space-between"} {...others} />);
}

export default Component;
