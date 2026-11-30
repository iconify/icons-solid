import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/j3vbb84sk.css';
import '../../css/s/szfaz-bqv.css';
import '../../css/x/x25jo4bjf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="j3vbb84sk"/><path class="szfaz-bqv"/><path class="x25jo4bjf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:scale-3d"} {...others} />);
}

export default Component;
