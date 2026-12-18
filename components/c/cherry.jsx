import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lhbuljbii.css';
import '../../css/b/bxhx4bb_c.css';
import '../../css/d/d74r-bzxf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="lhbuljbii"/><circle class="bxhx4bb_c"/><path class="d74r-bzxf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cherry"} {...others} />);
}

export default Component;
