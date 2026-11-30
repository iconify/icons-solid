import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/h/hm07-9hta.css';
import '../../css/r/rugb9591w.css';
import '../../css/s/s55olbcqz.css';
import '../../css/x/xug_ioboh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGb4u3FbdC" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="hm07-9hta"/><path class="rugb9591w"/></mask><g mask="url(#SVGb4u3FbdC)"><path class="s55olbcqz"/></g><path class="xug_ioboh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:square-arrow-up-right-enter-filled"} {...others} />);
}

export default Component;
