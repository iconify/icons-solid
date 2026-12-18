import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xbimu0bav.css';
import '../../css/r/rzcskettu.css';
import '../../css/q/qt10mybnb.css';
import '../../css/r/r-086cbld.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xbimu0bav"/><path class="rzcskettu"/><path class="qt10mybnb"/><path class="r-086cbld"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:user-round-x"} {...others} />);
}

export default Component;
