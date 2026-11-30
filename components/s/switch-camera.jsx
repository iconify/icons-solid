import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/h611d8boh.css';
import '../../css/c/cp6ajxbhq.css';
import '../../css/z/zi6i3lb4t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="h611d8boh"/><path class="cp6ajxbhq"/><path class="zi6i3lb4t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:switch-camera"} {...others} />);
}

export default Component;
