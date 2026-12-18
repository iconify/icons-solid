import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rvet2_0nb.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rvet2_0nb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:settings-01-solid"} {...others} />);
}

export default Component;
