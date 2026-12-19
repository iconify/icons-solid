import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/o/osvw2rjsd.css';
import '../../css/c/clb7esbeg.css';
import '../../css/k/ku8tctbei.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="osvw2rjsd"/><path class="clb7esbeg"/><path class="ku8tctbei"/><path class="ey-iqibqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:xiaomi"} {...others} />);
}

export default Component;
