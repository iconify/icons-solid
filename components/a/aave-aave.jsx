import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/i/iqqyxl63t.css';
import '../../css/p/pl8tt0bqw.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="iqqyxl63t"/><path class="pl8tt0bqw"/><path class="ey-iqibqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:aave-aave"} {...others} />);
}

export default Component;
