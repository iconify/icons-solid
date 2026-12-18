import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/z1jfbbbin.css';
import '../../css/b/bzo_d9c7g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="z1jfbbbin"/><path class="bzo_d9c7g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:crop"} {...others} />);
}

export default Component;
