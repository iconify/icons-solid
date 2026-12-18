import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i4ed-geid.css';
import '../../css/o/o2f5p6b2k.css';
import '../../css/a/an2kk0bxw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="i4ed-geid"/><path class="o2f5p6b2k"/><line x1="15.41" x2="19.41" y1="8.09" y2="4.09"/><path class="an2kk0bxw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:medicine-box"} {...others} />);
}

export default Component;
