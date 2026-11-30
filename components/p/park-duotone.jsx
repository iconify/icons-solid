import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/t/tav6zkbbo.css';
import '../../css/q/qyq-6sbym.css';
import '../../css/b/bec7dsb6m.css';
import '../../css/z/zqmb4hecx.css';
import '../../css/o/oi6h-nbyh.css';
import '../../css/f/f1uza9v0m.css';
import '../../css/v/vd4k3ebvy.css';
import '../../css/n/n5_8azbnw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="tav6zkbbo"/><path class="qyq-6sbym"/><path class="bec7dsb6m"/><path class="zqmb4hecx"/><path class="oi6h-nbyh"/><path class="f1uza9v0m"/><path class="vd4k3ebvy"/><path class="n5_8azbnw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:park-duotone"} {...others} />);
}

export default Component;
