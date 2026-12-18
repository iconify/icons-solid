import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/k5e7z3bvs.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="k5e7z3bvs"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:plane-dollar"} {...others} />);
}

export default Component;
