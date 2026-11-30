import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jmjk_-bis.css';
import '../../css/u/uw5oopbyc.css';
import '../../css/t/tthwrtzkx.css';
import '../../css/o/o54lkeb5t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="jmjk_-bis"/><path class="uw5oopbyc"/><path class="tthwrtzkx"/><path class="o54lkeb5t"/><path class="jmjk_-bis"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:images-duotone"} {...others} />);
}

export default Component;
