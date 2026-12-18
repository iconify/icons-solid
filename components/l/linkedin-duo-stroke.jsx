import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tthpocfrn.css';
import '../../css/e/ex9hcbb1d.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="tthpocfrn"/><path class="ex9hcbb1d"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:linkedin-duo-stroke"} {...others} />);
}

export default Component;
