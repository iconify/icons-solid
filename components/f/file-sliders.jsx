import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/en-edvioi.css';
import '../../css/y/yr8pxqbhx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="en-edvioi"/><path class="yr8pxqbhx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:file-sliders"} {...others} />);
}

export default Component;
