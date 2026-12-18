import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h11vsuspo.css';
import '../../css/r/rdbyxwbov.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="h11vsuspo"/><path class="rdbyxwbov"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:layer-three-duo-stroke"} {...others} />);
}

export default Component;
