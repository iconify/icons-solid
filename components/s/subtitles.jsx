import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gy28wzbkg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="gy28wzbkg"/><line x1="6" x2="8" y1="12" y2="12"/><line x1="11.5" x2="18" y1="12" y2="12"/><line x1="6" x2="12.5" y1="15.5" y2="15.5"/><line x1="16" x2="18" y1="15.5" y2="15.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:subtitles"} {...others} />);
}

export default Component;
