import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dsgpp3dys.css';
import '../../css/b/bzyxrzbad.css';
import '../../css/g/gvfjfugrd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="dsgpp3dys"/><path class="bzyxrzbad"/><path class="gvfjfugrd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:binoculars"} {...others} />);
}

export default Component;
