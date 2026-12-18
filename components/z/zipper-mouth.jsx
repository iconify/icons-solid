import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/l/lzv0xjbga.css';
import '../../css/m/m_r0_ib6g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="m4l-9ybuj"/><circle class="lzv0xjbga"/><circle class="m_r0_ib6g"/><line x1="7" x2="17" y1="15.5" y2="15.5"/><line x1="9.5" x2="9.5" y1="14.25" y2="16.75"/><line x1="12" x2="12" y1="14.25" y2="16.75"/><line x1="14.5" x2="14.5" y1="14.25" y2="16.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:zipper-mouth"} {...others} />);
}

export default Component;
