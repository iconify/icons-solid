import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ic5f75rby.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ic5f75rby"/><line x1="12.5" x2="12" y1="18" y2="19.5"/><line x1="16.5" x2="16" y1="18" y2="19.5"/><line x1="20.5" x2="20" y1="18" y2="19.5"/><line x1="14.5" x2="14.08" y1="20.25" y2="21.5"/><line x1="18.5" x2="18.08" y1="20.25" y2="21.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cloud-moon-drizzle"} {...others} />);
}

export default Component;
