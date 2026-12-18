import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7h8rlif.css';
import '../../css/m/m95ibccvh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="sv7h8rlif"/><path class="m95ibccvh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:envelope-duo-stroke"} {...others} />);
}

export default Component;
