import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wo1gjmr5l.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wo1gjmr5l"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:safety-pin"} {...others} />);
}

export default Component;
