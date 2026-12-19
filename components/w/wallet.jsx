import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/g56tfebny.css';
import '../../css/q/qhhzdqb4g.css';
import '../../css/n/nlfqqub6j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="g56tfebny"/><path class="qhhzdqb4g"/><path class="nlfqqub6j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet"} {...others} />);
}

export default Component;
