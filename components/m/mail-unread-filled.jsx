import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/chj_occ4o.css';
import '../../css/y/yaen7f9-i.css';
import '../../css/p/pfq45eb-t.css';
import '../../css/x/x-258nbhs.css';
import '../../css/x/xd5kflbch.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGHRq6fc3r" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="chj_occ4o"/></mask><g mask="url(#SVGHRq6fc3r)"><path class="yaen7f9-i"/><path class="pfq45eb-t"/><path class="x-258nbhs"/></g><path class="xd5kflbch"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:mail-unread-filled"} {...others} />);
}

export default Component;
