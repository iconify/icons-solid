import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/heswl2b3t.css';
import '../../css/k/ktu3cgbos.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="heswl2b3t"/><path clip-rule="evenodd" class="ktu3cgbos"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:car-front-view-duo-solid"} {...others} />);
}

export default Component;
