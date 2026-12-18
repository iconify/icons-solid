import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/c-n4xqb_r.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="c-n4xqb_r"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:wrench-alert"} {...others} />);
}

export default Component;
