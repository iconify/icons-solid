import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/urv-9cvcn.css';
import '../../css/g/golnp5b9e.css';
import '../../css/n/n73pbuwgr.css';
import '../../css/x/xbtzhdc8r.css';
import '../../css/r/rhstsgbkl.css';
import '../../css/w/wsm2i-wmd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="urv-9cvcn"/><path class="golnp5b9e"/><path class="n73pbuwgr"/><path class="xbtzhdc8r"/><path class="rhstsgbkl"/><path class="golnp5b9e"/><path class="n73pbuwgr"/><path class="wsm2i-wmd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:mail-search-duotone"} {...others} />);
}

export default Component;
