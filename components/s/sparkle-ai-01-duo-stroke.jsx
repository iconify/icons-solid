import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t53i2ubev.css';
import '../../css/m/m01pk7d-o.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="t53i2ubev"/><path class="m01pk7d-o"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:sparkle-ai-01-duo-stroke"} {...others} />);
}

export default Component;
