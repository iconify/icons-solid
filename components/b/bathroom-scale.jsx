import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o-ubi_rkq.css';
import '../../css/t/tta5zkqkd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="o-ubi_rkq"/><path class="tta5zkqkd"/><line x1="12" x2="13.5" y1="10.5" y2="8"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bathroom-scale"} {...others} />);
}

export default Component;
