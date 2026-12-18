import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r-rt0smax.css';
import '../../css/l/lcgbj077i.css';
import '../../css/k/k6rsamf_y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="r-rt0smax"/><path class="lcgbj077i"/><rect class="k6rsamf_y"/><line x1="8" x2="16" y1="14" y2="14"/><line x1="10.5" x2="10.5" y1="9.75" y2="11.75"/><line x1="13.5" x2="13.5" y1="9.75" y2="11.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:file-calendar"} {...others} />);
}

export default Component;
