import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/b/bijo83g6g.css';
import '../../css/g/g1ngiqbvc.css';
import '../../css/n/nnbqzwbtc.css';
import '../../css/m/m_zjykfeh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGrkpevuHM" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="bijo83g6g"/><path class="g1ngiqbvc"/></mask><g mask="url(#SVGrkpevuHM)"><path class="nnbqzwbtc"/><path class="m_zjykfeh"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:save-filled"} {...others} />);
}

export default Component;
