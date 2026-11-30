import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jcbc7rpks.css';
import '../../css/e/ecv93tbzs.css';
import '../../css/d/de5sfacya.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="jcbc7rpks"/><path class="ecv93tbzs"/><path class="de5sfacya"/><path class="jcbc7rpks"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:message-code-duotone"} {...others} />);
}

export default Component;
