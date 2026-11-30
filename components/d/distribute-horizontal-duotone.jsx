import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/r5xshmk3d.css';
import '../../css/b/baji9pdkw.css';
import '../../css/c/c8aby6pqf.css';
import '../../css/t/ttkfui4hz.css';
import '../../css/o/omdsg5a5r.css';
import '../../css/m/m8cjpmb_a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="r5xshmk3d"/><path class="baji9pdkw"/><path class="r5xshmk3d"/><path class="baji9pdkw"/><path class="c8aby6pqf"/><path class="ttkfui4hz"/><path class="omdsg5a5r"/><path class="m8cjpmb_a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:distribute-horizontal-duotone"} {...others} />);
}

export default Component;
