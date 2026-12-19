import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v-4j92goj.css';
import '../../css/j/jzaum-b0y.css';
import '../../css/f/f7bc5zu_z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="v-4j92goj"/><path class="jzaum-b0y"/><path class="f7bc5zu_z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:html-3-outline"} {...others} />);
}

export default Component;
