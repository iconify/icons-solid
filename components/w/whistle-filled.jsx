import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/t/tik2n_qew.css';
import '../../css/f/f22zuxqay.css';
import '../../css/s/s5b5n8w3s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGGyYsfdTs" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="tik2n_qew"/></mask><g mask="url(#SVGGyYsfdTs)"><path class="f22zuxqay"/><path class="s5b5n8w3s"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:whistle-filled"} {...others} />);
}

export default Component;
