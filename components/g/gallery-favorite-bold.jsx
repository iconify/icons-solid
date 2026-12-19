import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/beene2b4z.css';
import '../../css/j/jhh2bzxrz.css';
import '../../css/g/gsdj6wsoi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="beene2b4z"/><path class="jhh2bzxrz"/><path class="gsdj6wsoi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gallery-favorite-bold"} {...others} />);
}

export default Component;
