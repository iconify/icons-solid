import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jolq3zbjp.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="jolq3zbjp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:car-front-view-solid"} {...others} />);
}

export default Component;
