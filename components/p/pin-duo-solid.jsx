import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rl7wn-_jw.css';
import '../../css/d/d_rshxbra.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rl7wn-_jw"/><path class="d_rshxbra"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:pin-duo-solid"} {...others} />);
}

export default Component;
