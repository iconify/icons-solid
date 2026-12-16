import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/v9oldy6uq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="v9oldy6uq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:leafy-green-gloss"} {...others} />);
}

export default Component;
