import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kl0swwbld.css';
import '../../css/t/tvjls2c7g.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kl0swwbld"/><path class="tvjls2c7g"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:server-duo-stroke"} {...others} />);
}

export default Component;
