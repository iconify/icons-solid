import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rybryb0to.css';
import '../../css/f/fgr6dkbls.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rybryb0to"/><rect class="fgr6dkbls"/><line x1="11.5" x2="20.5" y1="5.5" y2="5.5"/><line x1="11.5" x2="20.5" y1="12" y2="12"/><line x1="11.5" x2="20.5" y1="18.5" y2="18.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:checklist"} {...others} />);
}

export default Component;
