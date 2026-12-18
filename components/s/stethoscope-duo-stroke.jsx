import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/q0g36o44w.css';
import '../../css/s/sdtq7qbwh.css';
import '../../css/t/tccuefbvc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="q0g36o44w"/><path class="sdtq7qbwh"/><path class="tccuefbvc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:stethoscope-duo-stroke"} {...others} />);
}

export default Component;
