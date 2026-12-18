import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/ye0u2pleo.css';
import '../../css/s/sj_e1kbmy.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ye0u2pleo"/><path class="sj_e1kbmy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:framer-duo-stroke"} {...others} />);
}

export default Component;
