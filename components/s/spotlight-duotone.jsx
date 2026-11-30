import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g-dnvxbva.css';
import '../../css/a/ayhuysrgp.css';
import '../../css/u/uoy_gqbem.css';
import '../../css/t/tw10oyxsm.css';
import '../../css/j/j--17rbfs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="g-dnvxbva"/><path class="ayhuysrgp"/><path class="uoy_gqbem"/><path class="tw10oyxsm"/><path class="g-dnvxbva"/><path class="j--17rbfs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:spotlight-duotone"} {...others} />);
}

export default Component;
