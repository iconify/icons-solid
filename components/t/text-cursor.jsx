import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/s/s7sannb6v.css';
import '../../css/l/lduru1b9y.css';
import '../../css/e/eqbdsd7vq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="s7sannb6v"/><path class="lduru1b9y"/><path class="eqbdsd7vq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:text-cursor"} {...others} />);
}

export default Component;
