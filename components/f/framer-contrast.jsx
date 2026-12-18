import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sce-vo_8y.css';
import '../../css/e/edhvrsbcj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="sce-vo_8y"/><path class="edhvrsbcj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:framer-contrast"} {...others} />);
}

export default Component;
