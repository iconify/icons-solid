import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/w/w9rdduotw.css';
import '../../css/c/ceb7t5bbv.css';
import '../../css/u/utu_o_b1a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGjiHVudoF" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="w9rdduotw"/></mask><g mask="url(#SVGjiHVudoF)"><path class="ceb7t5bbv"/></g><path class="utu_o_b1a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:folder-symlink-filled"} {...others} />);
}

export default Component;
