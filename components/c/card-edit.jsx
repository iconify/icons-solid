import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jkaoz-ewz.css';
import '../../css/u/u5klh4kof.css';
import '../../css/a/a81z1x15j.css';
import '../../css/m/m4uzoyrvc.css';
import '../../css/t/t_7jlgbor.css';
import '../../css/o/ockxrve2a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jkaoz-ewz"/><path class="u5klh4kof"/><path class="a81z1x15j"/><path class="m4uzoyrvc"/><path class="t_7jlgbor"/><path class="ockxrve2a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-edit"} {...others} />);
}

export default Component;
