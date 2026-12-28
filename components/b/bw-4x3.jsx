import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/ka2j-7_4y.css';
import '../../css/l/lm6pm0b8y.css';
import '../../css/l/l7h457b2f.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="ka2j-7_4y"/><path class="lm6pm0b8y"/><path class="l7h457b2f"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:bw-4x3"} {...others} />);
}

export default Component;
