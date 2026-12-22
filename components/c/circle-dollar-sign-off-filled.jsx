import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jz0hnacxf.css';
import '../../css/n/nvd09szuz.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="jz0hnacxf"/><path class="nvd09szuz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:circle-dollar-sign-off-filled"} {...others} />);
}

export default Component;
