import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fbyxqwerc.css';
import '../../css/c/csf4wwbbg.css';
import '../../css/p/pujewgbfk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="fbyxqwerc"/><path class="csf4wwbbg"/><path class="pujewgbfk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:flask"} {...others} />);
}

export default Component;
