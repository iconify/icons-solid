import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bpu1ajfgl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bpu1ajfgl"/><line x1="14" x2="14" y1="11.25" y2="15.5"/><line x1="14" x2="14" y1="18.5" y2="21"/><line x1="11.5" x2="16.5" y1="21" y2="21"/><line x1="12" x2="16" y1="11.25" y2="11.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:clamp"} {...others} />);
}

export default Component;
