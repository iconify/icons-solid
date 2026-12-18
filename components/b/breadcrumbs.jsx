import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hsi8j4dhg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="hsi8j4dhg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:breadcrumbs"} {...others} />);
}

export default Component;
