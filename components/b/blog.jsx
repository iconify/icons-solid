import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i6gclobyd.css';
import '../../css/r/r7qv-iblx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i6gclobyd"/><line x1="7" x2="12" y1="7.5" y2="7.5"/><line x1="7" x2="12" y1="11" y2="11"/><line x1="7" x2="9.5" y1="14.5" y2="14.5"/><path class="r7qv-iblx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:blog"} {...others} />);
}

export default Component;
