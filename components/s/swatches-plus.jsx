import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/j78w0m21j.css';
import '../../css/x/xql02dbds.css';
import '../../css/t/tm2jjrbfq.css';
import '../../css/s/s9d8c4bsj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="j78w0m21j"/><path class="xql02dbds"/><circle class="tm2jjrbfq"/><path class="s9d8c4bsj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:swatches-plus"} {...others} />);
}

export default Component;
