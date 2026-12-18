import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/alubmebhz.css';
import '../../css/c/c2g5y3ddi.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="alubmebhz"/><path class="c2g5y3ddi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:delete-dustbin-01-duo-stroke"} {...others} />);
}

export default Component;
