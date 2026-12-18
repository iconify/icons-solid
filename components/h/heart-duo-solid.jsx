import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pbx0h37xz.css';
import '../../css/l/lrfa1f20d.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="pbx0h37xz"/><path class="lrfa1f20d"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:heart-duo-solid"} {...others} />);
}

export default Component;
