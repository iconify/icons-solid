import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/psikgb40q.css';
import '../../css/s/s0f29j-sd.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="psikgb40q"/><path class="s0f29j-sd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:truck-duo-stroke"} {...others} />);
}

export default Component;
