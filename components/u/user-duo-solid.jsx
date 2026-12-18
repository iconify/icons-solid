import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rb5wa7blz.css';
import '../../css/b/bjc63sbbc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rb5wa7blz"/><path class="bjc63sbbc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:user-duo-solid"} {...others} />);
}

export default Component;
