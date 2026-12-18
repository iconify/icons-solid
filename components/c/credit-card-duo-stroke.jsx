import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bi4u99bhm.css';
import '../../css/h/hb42fu14n.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="bi4u99bhm"/><path class="hb42fu14n"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:credit-card-duo-stroke"} {...others} />);
}

export default Component;
