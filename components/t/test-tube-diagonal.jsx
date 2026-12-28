import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/ulv7xbbdr.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ulv7xbbdr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:test-tube-diagonal"} {...others} />);
}

export default Component;
