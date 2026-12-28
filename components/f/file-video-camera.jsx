import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bj1p4waie.css';
import '../../css/y/y74196bux.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="bj1p4waie"/><path class="y74196bux"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:file-video-camera"} {...others} />);
}

export default Component;
