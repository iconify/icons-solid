import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/cy6gih_ji.css';
import '../../css/j/ji0othzzb.css';
import '../../css/i/ici-s03hm.css';
import '../../css/n/nep__zbol.css';
import '../../css/r/rsxfj4bau.css';
import '../../css/m/mhemkvj0k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG1LRhFd0B" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="cy6gih_ji"/><path class="ji0othzzb"/><path class="ici-s03hm"/></mask><g mask="url(#SVG1LRhFd0B)"><path class="nep__zbol"/><path class="rsxfj4bau"/></g><path class="mhemkvj0k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:battery-full-filled"} {...others} />);
}

export default Component;
