import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xl9kykb9x.css';
import '../../css/o/ok219mbzl.css';
import '../../css/j/jzcm0vbrk.css';
import '../../css/g/gip1qbbcn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="xl9kykb9x"/><rect class="ok219mbzl"/><rect class="jzcm0vbrk"/><line x1="12" x2="12" y1="7.5" y2="12"/><path class="gip1qbbcn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:org-chart"} {...others} />);
}

export default Component;
