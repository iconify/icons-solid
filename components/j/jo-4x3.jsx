import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/ydt_kaboh.css';
import '../../css/n/nv9qcacyl.css';
import '../../css/m/m_vrkj-ib.css';
import '../../css/y/y8er67bbk.css';
import '../../css/f/ff5z95jwz.css';
import '../../css/j/j5zbu1beb.css';
import '../../css/v/vofpcaclg.css';

const viewBox = {"width":640,"height":480};
const content = `<defs><clipPath id="SVG0yxePggs"><path class="ydt_kaboh"/></clipPath></defs><g clip-path="url(#SVG0yxePggs)" transform="translate(110.5)scale(.9375)"><g class="nv9qcacyl"><path class="m_vrkj-ib"/><path class="y8er67bbk"/><path class="ff5z95jwz"/><path class="j5zbu1beb"/><path class="vofpcaclg"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:jo-4x3"} {...others} />);
}

export default Component;
