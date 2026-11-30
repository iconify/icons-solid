import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/uo2gp_b6b.css';
import '../../css/q/qcplx7quz.css';
import '../../css/y/ydvcnsbjf.css';
import '../../css/o/o67wql4zn.css';
import '../../css/g/giayhddwb.css';
import '../../css/m/mxuubybyt.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/i/i58tk4-wx.css';
import '../../css/f/fwyf93qcw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG1RBXxeTs" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="uo2gp_b6b"/><path class="qcplx7quz"/></mask><mask id="SVGkoUqUbdw" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ydvcnsbjf"/></mask><g mask="url(#SVG1RBXxeTs)"><path class="o67wql4zn"/></g><path class="giayhddwb"/><path class="mxuubybyt"/><g mask="url(#SVGkoUqUbdw)"><path class="sxs-rfblv"/></g><path class="i58tk4-wx"/><g mask="url(#SVGkoUqUbdw)"><path class="fwyf93qcw"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:megaphone-off-filled"} {...others} />);
}

export default Component;
