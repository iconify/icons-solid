import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/t/tmxsr7y-b.css';
import '../../css/c/cqm35ob4n.css';
import '../../css/f/fo0id7bzj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qkllh3m2d"/><path class="tmxsr7y-b"/><path class="cqm35ob4n"/><path class="fo0id7bzj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:3d-square-twotone"} {...others} />);
}

export default Component;
