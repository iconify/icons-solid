import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vqgqo21na.css';
import '../../css/k/k6y_dpblv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vqgqo21na"/><path class="k6y_dpblv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:wallet-duo-solid"} {...others} />);
}

export default Component;
