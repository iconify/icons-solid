import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gv7je3wbh.css';
import '../../css/y/yn3k5nh-d.css';
import '../../css/h/h9u29_gup.css';
import '../../css/f/ffhwlhb7e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="gv7je3wbh"/><path class="yn3k5nh-d"/><path class="h9u29_gup"/><path class="ffhwlhb7e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:blood-pressure"} {...others} />);
}

export default Component;
