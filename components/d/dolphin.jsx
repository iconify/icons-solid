import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/o/o57vzrv-i.css';
import '../../css/j/j76rl3p8y.css';
import '../../css/f/f7nzby0xn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="o57vzrv-i"/><path class="j76rl3p8y"/><path class="f7nzby0xn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:dolphin"} {...others} />);
}

export default Component;
