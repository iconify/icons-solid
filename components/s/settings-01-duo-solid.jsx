import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/eeeagebxh.css';
import '../../css/x/xu1fe8k_b.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="eeeagebxh"/><path class="xu1fe8k_b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:settings-01-duo-solid"} {...others} />);
}

export default Component;
