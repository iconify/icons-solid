import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d3fze5_8m.css';
import '../../css/j/jaav0sbqu.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="d3fze5_8m"/><path class="jaav0sbqu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:clipboard-paste-filled"} {...others} />);
}

export default Component;
