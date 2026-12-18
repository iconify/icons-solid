import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tvrhk_dgn.css';
import '../../css/h/h_kxqdbqt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="tvrhk_dgn"/><path class="h_kxqdbqt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:diff"} {...others} />);
}

export default Component;
