import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xknzh_b2s.css';
import '../../css/a/a987o3bxn.css';
import '../../css/o/oznxev1uj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xknzh_b2s"/><path class="a987o3bxn"/><circle class="oznxev1uj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pudding"} {...others} />);
}

export default Component;
