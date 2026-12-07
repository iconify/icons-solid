import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/a_3pxtq3l.css';
import '../../css/x/xomsf6buj.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="a_3pxtq3l"/><path class="xomsf6buj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:app-window-x-filled"} {...others} />);
}

export default Component;
