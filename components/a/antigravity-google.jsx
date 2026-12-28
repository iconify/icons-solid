import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/it_8ufy5d.css';

const viewBox = {"width":207,"height":207};
const content = `<path class="it_8ufy5d"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg:antigravity-google"} {...others} />);
}

export default Component;
