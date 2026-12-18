import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/st-cfobvf.css';
import '../../css/a/avq-0ggey.css';
import '../../css/u/ue8cpkihj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="st-cfobvf"/><circle class="avq-0ggey"/><path class="ue8cpkihj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:duct-tape"} {...others} />);
}

export default Component;
