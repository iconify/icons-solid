import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/v/v2_tgfzxt.css';
import '../../css/a/akzz718pj.css';
import '../../css/y/y1_cjqb2z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="v2_tgfzxt"/><path class="akzz718pj"/><path class="y1_cjqb2z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:key-square"} {...others} />);
}

export default Component;
