import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gwg0crbnq.css';
import '../../css/l/l12gw-bhd.css';
import '../../css/t/tnit6sbsn.css';
import '../../css/d/drrk70b9f.css';
import '../../css/o/onxkhw-0e.css';
import '../../css/d/dz3iuuw0t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="gwg0crbnq"/><path class="l12gw-bhd"/><path class="tnit6sbsn"/><path class="drrk70b9f"/><path class="onxkhw-0e"/><path class="dz3iuuw0t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:buildings-bulk"} {...others} />);
}

export default Component;
