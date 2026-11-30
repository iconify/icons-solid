import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/s/sx8wuyq_k.css';
import '../../css/e/elu07w2fm.css';
import '../../css/u/uwuabqdqo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGMBNizc2Z" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="sx8wuyq_k"/></mask><g mask="url(#SVGMBNizc2Z)"><path class="elu07w2fm"/><path class="uwuabqdqo"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:settings-cog-filled"} {...others} />);
}

export default Component;
