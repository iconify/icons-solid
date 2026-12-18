import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xue0c2b3t.css';
import '../../css/k/knkuhacur.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="xue0c2b3t"/><path class="knkuhacur"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:trophy-duo-stroke"} {...others} />);
}

export default Component;
