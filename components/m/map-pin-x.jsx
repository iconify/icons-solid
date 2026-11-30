import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x8pvnwt0s.css';
import '../../css/d/df3jekbck.css';
import '../../css/r/r-086cbld.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="x8pvnwt0s"/><path class="df3jekbck"/><path class="r-086cbld"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:map-pin-x"} {...others} />);
}

export default Component;
