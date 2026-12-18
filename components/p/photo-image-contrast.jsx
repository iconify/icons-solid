import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/ruujnfj_x.css';
import '../../css/j/j-bu8sbyb.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ruujnfj_x"/><path class="j-bu8sbyb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:photo-image-contrast"} {...others} />);
}

export default Component;
