import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/b7ykobb8x.css';
import '../../css/n/nmk_rc0kg.css';
import '../../css/m/m2yqdj17k.css';
import '../../css/b/bmag5rjhj.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="b7ykobb8x"/><path class="nmk_rc0kg"/><path class="m2yqdj17k"/><path class="bmag5rjhj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:goravel-wordmark"} {...others} />);
}

export default Component;
