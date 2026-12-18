import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/ulvxzjb2d.css';
import '../../css/p/phzouaccc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ulvxzjb2d"/><path class="phzouaccc"/><line x1="12" x2="12" y1="9" y2="19.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:lettuce"} {...others} />);
}

export default Component;
