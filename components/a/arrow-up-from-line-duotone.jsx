import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gq7ekvq9q.css';
import '../../css/p/p8je66b4a.css';
import '../../css/t/tc5jo_b9u.css';
import '../../css/p/prckr-bzl.css';
import '../../css/v/vc1mckb3d.css';
import '../../css/q/qik8460ao.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="gq7ekvq9q"/><path class="p8je66b4a"/><path class="tc5jo_b9u"/><path class="prckr-bzl"/><path class="vc1mckb3d"/><path class="qik8460ao"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:arrow-up-from-line-duotone"} {...others} />);
}

export default Component;
