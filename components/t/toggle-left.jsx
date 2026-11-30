import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jk_a5s_4t.css';
import '../../css/z/znepnvcja.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="jk_a5s_4t"/><path class="znepnvcja"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:toggle-left"} {...others} />);
}

export default Component;
