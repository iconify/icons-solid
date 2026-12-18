import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qy4pgrrvq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qy4pgrrvq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:navigation-arrow"} {...others} />);
}

export default Component;
