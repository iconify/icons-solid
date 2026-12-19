import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gj_u6z0wa.css';
import '../../css/n/nrbydnbvg.css';
import '../../css/q/qjdf7b4an.css';
import '../../css/j/jpydzubhy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gj_u6z0wa"/><path class="nrbydnbvg"/><path class="qjdf7b4an"/><path class="jpydzubhy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:clock"} {...others} />);
}

export default Component;
