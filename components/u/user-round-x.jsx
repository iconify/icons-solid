import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/ux41od5te.css';
import '../../css/r/rzcskettu.css';
import '../../css/w/waa0h5bqo.css';
import '../../css/r/r-086cbld.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ux41od5te"/><path class="rzcskettu"/><path class="waa0h5bqo"/><path class="r-086cbld"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:user-round-x"} {...others} />);
}

export default Component;
