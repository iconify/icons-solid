import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/h/hjoaxhaoi.css';
import '../../css/d/dprgfdcfo.css';
import '../../css/c/cqyw5kqdz.css';
import '../../css/v/vk9tnzbje.css';
import '../../css/u/uyxhoke_a.css';
import '../../css/n/nfzg0inqu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGOdDSSd5p" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="hjoaxhaoi"/><path class="dprgfdcfo"/><path class="cqyw5kqdz"/><path class="vk9tnzbje"/></mask><g mask="url(#SVGOdDSSd5p)"><path class="uyxhoke_a"/><path class="nfzg0inqu"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:barrel-filled"} {...others} />);
}

export default Component;
