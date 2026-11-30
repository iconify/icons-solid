import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/c2h1yqjpr.css';
import '../../css/q/qb2gh7q5f.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="c2h1yqjpr"/><path class="qb2gh7q5f"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:square-plus-corner-filled"} {...others} />);
}

export default Component;
