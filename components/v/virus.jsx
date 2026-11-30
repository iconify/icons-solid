import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/omqvnebre.css';
import '../../css/j/j5ssl98ik.css';
import '../../css/y/y1_n5ybuz.css';
import '../../css/a/af6763buv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="omqvnebre"/><path class="j5ssl98ik"/><path class="y1_n5ybuz"/><path class="af6763buv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:virus"} {...others} />);
}

export default Component;
