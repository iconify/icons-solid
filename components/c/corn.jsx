import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o33v8sb9b.css';
import '../../css/e/ef2aw_b6f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="o33v8sb9b"/><path class="ef2aw_b6f"/><line x1="12" x2="12" y1="6" y2="15"/><line x1="8.1" x2="15.9" y1="7.75" y2="7.75"/><line x1="8" x2="16" y1="11.25" y2="11.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:corn"} {...others} />);
}

export default Component;
