import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/m1be_5t2l.css';
import '../../css/s/sb6mvwbeu.css';
import '../../css/c/cywk83mth.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="m1be_5t2l"/><path class="sb6mvwbeu"/><path class="cywk83mth"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:cz-1x1"} {...others} />);
}

export default Component;
