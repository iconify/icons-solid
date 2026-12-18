import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/oy3iymb7t.css';
import '../../css/o/ogaorabxp.css';
import '../../css/k/km0vy2g4z.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="oy3iymb7t"/><path class="ogaorabxp"/><path class="km0vy2g4z"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:play-circle-contrast"} {...others} />);
}

export default Component;
