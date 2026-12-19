import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z20ml-37l.css';
import '../../css/b/beene2b4z.css';
import '../../css/j/jhh2bzxrz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="z20ml-37l"/><path class="beene2b4z"/><path class="jhh2bzxrz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gallery-remove-bold"} {...others} />);
}

export default Component;
