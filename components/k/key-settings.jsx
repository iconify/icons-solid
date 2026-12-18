import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/ljl0n5d7b.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ljl0n5d7b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:key-settings"} {...others} />);
}

export default Component;
