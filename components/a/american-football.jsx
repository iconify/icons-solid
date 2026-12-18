import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rdi4pi8jo.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rdi4pi8jo"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:american-football"} {...others} />);
}

export default Component;
