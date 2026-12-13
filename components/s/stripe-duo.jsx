import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kfqgxkbyj.css';
import '../../css/h/hv0cqz40k.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kfqgxkbyj secondary"/><path class="hv0cqz40k primary"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:stripe-duo"} {...others} />);
}

export default Component;
