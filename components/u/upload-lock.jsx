import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tqm3b_2-p.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="tqm3b_2-p"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:upload-lock"} {...others} />);
}

export default Component;
