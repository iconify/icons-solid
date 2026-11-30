import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qt1hvubdz.css';
import '../../css/z/zvqiann_g.css';
import '../../css/d/d4q_hsb9i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="qt1hvubdz"/><path class="zvqiann_g"/><path class="d4q_hsb9i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:graduation-cap"} {...others} />);
}

export default Component;
