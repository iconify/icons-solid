import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cq_ht9_kc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="cq_ht9_kc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:qwen-solid"} {...others} />);
}

export default Component;
