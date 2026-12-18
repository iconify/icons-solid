import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lxzz25ofp.css';
import '../../css/w/wym6vubyl.css';
import '../../css/q/q85zcbchq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lxzz25ofp"/><circle class="wym6vubyl"/><path class="q85zcbchq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:child-seat"} {...others} />);
}

export default Component;
