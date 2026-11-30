import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rsxfj4bau.css';
import '../../css/y/ypi1wdblt.css';
import '../../css/b/bneg8hbuh.css';
import '../../css/m/mhemkvj0k.css';
import '../../css/m/mi7pnccmc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="rsxfj4bau"/><path class="ypi1wdblt"/><path class="bneg8hbuh"/><path class="mhemkvj0k"/><path class="mi7pnccmc"/><path class="rsxfj4bau"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:battery-full-duotone"} {...others} />);
}

export default Component;
