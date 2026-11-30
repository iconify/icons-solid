import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/r19yuzbka.css';
import '../../css/t/tvo4jqbvm.css';
import '../../css/s/sdxal4b7h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="r19yuzbka"/><path class="tvo4jqbvm"/><path class="r19yuzbka"/><path class="tvo4jqbvm"/><path class="sdxal4b7h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:mouse-pointer-ban-duotone"} {...others} />);
}

export default Component;
