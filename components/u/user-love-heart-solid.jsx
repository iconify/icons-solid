import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h1aiybqcb.css';
import '../../css/w/w1-2ld-im.css';
import '../../css/b/bjc63sbbc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="h1aiybqcb"/><path class="w1-2ld-im"/><path class="bjc63sbbc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:user-love-heart-solid"} {...others} />);
}

export default Component;
