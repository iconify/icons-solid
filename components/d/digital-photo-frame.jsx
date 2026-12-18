import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ysp5zk7hz.css';
import '../../css/x/xd29djnsj.css';
import '../../css/o/o8p92ubfv.css';
import '../../css/z/ziy_e6btg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ysp5zk7hz"/><path class="xd29djnsj"/><circle class="o8p92ubfv"/><path class="ziy_e6btg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:digital-photo-frame"} {...others} />);
}

export default Component;
