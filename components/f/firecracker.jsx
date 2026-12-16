import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vq3li5b7t.css';
import '../../css/c/c3w5sb5ax.css';
import '../../css/m/mrlhe95xq.css';
import '../../css/e/eqcrn6w1m.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vq3li5b7t wm-k"/><path class="c3w5sb5ax wm-k"/><path class="mrlhe95xq wm-a"/><path class="eqcrn6w1m wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:firecracker"} {...others} />);
}

export default Component;
