import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ixa1c3lmr.css';
import '../../css/j/jvx0gaclu.css';
import '../../css/l/l47upbcwx.css';
import '../../css/n/ndpg37_5i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ixa1c3lmr"/><path class="jvx0gaclu"/><path class="l47upbcwx"/><path class="ndpg37_5i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:paintbrush-filled"} {...others} />);
}

export default Component;
