import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/f3fbq-eyl.css';
import '../../css/o/osf1ekb9r.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="f3fbq-eyl"/><path class="osf1ekb9r"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:dumbbell-duo-stroke"} {...others} />);
}

export default Component;
