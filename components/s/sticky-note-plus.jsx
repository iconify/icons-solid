import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gxp7fpbsk.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gxp7fpbsk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sticky-note-plus"} {...others} />);
}

export default Component;
