import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/ru4gceocw.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ru4gceocw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:battery-three-cell"} {...others} />);
}

export default Component;
