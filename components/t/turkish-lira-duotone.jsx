import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/ovhnnnb3d.css';
import '../../css/k/kwcv4yfxn.css';
import '../../css/d/dg6px622h.css';
import '../../css/h/hohfx4bdl.css';
import '../../css/e/eb9kw9b8c.css';
import '../../css/r/roctp5i7i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ovhnnnb3d"/><path class="kwcv4yfxn"/><path class="dg6px622h"/><path class="hohfx4bdl"/><path class="eb9kw9b8c"/><path class="roctp5i7i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:turkish-lira-duotone"} {...others} />);
}

export default Component;
