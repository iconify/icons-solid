import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w595rcb-u.css';
import '../../css/m/mu07i8bjv.css';
import '../../css/z/zf67bfbzs.css';
import '../../css/c/cyk625bba.css';
import '../../css/v/vffo6db3o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="w595rcb-u"/><path class="mu07i8bjv"/><path class="zf67bfbzs"/><path class="cyk625bba"/><path class="vffo6db3o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:grapes"} {...others} />);
}

export default Component;
