import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/e/eq0silb2v.css';
import '../../css/h/hkn0hubuz.css';
import '../../css/i/i6uqz_bjq.css';
import '../../css/p/p7m_6_bdx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGOqHxLdsR" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="eq0silb2v"/></mask></defs><g mask="url(#SVGOqHxLdsR)"><path class="hkn0hubuz"/></g><path class="i6uqz_bjq"/><path class="p7m_6_bdx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:app-windows"} {...others} />);
}

export default Component;
